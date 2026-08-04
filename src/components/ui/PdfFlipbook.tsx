"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { PageFlip } from "page-flip";
import type { PDFDocumentLoadingTask, PDFDocumentProxy } from "pdfjs-dist";
import { loadPdfjs, renderRatio } from "@/lib/pdfjs";
import { playFlipSound } from "@/lib/flip-sound";

type Props = {
  /** Path to the PDF; null keeps the book closed. */
  file: string | null;
  title?: string;
  onClose: () => void;
};

/* How many pages ahead of the reader to draw, so a flip never reveals a blank
   sheet. Three covers the spread being turned to plus the one after it. */
const PRERENDER_AHEAD = 3;

/* Portals need a DOM, and this renders inside a server-rendered page. */
const noopSubscribe = () => () => {};
const useIsClient = () =>
  useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );

/**
 * Reads a PDF as a flipbook — two-page spread on desktop, single page on
 * narrow screens, with a page-turn animation and sound. Pages are drawn by
 * pdf.js onto canvases that StPageFlip animates.
 */
export default function PdfFlipbook({ file, title, onClose }: Props) {
  const isClient = useIsClient();
  if (!isClient || !file) return null;

  /* Keyed by file so every edition opens as a fresh book. */
  return createPortal(
    <Book key={file} file={file} title={title} onClose={onClose} />,
    document.body
  );
}

function Book({
  file,
  title,
  onClose,
}: {
  file: string;
  title?: string;
  onClose: () => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);

  const flipRef = useRef<PageFlip | null>(null);
  const docRef = useRef<PDFDocumentProxy | null>(null);
  const drawnRef = useRef<Set<number>>(new Set());
  const mutedRef = useRef(false);
  /* Sheet size in CSS px — pages waiting to be turned to are display:none, so
     their canvases measure 0 and cannot be sized from the DOM. */
  const sheetRef = useRef({ width: 0, height: 0 });
  /* Whether the book is currently nudged left so the closed cover reads as
     centred on screen. Only ever true in spread mode, on page 1. */
  const centredRef = useRef(false);
  /* Mirrors `page` so a rebuild (see the resize effect) can resume where the
     reader was without making the build effect depend on page state. */
  const pageRef = useRef(1);

  const [numPages, setNumPages] = useState(0);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [muted, setMuted] = useState(false);
  const [spread, setSpread] = useState(false);
  /* Bumped when the window changes size enough to matter; the build effect
     below depends on it and lays the book out again. */
  const [layoutKey, setLayoutKey] = useState(0);

  /* The flip handler is registered once, so it reads the toggle from a ref. */
  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  /* Sheet dimensions are measured once while the book is being built, so
     without this the book kept whatever size the window had when it opened:
     rotating a phone, or crossing the 900px one-sheet/two-sheet threshold on a
     tablet, left the pages either overflowing the stage or stranded in a
     corner. Rebuilding is only worth it when the change is real — a debounce
     plus a threshold keeps the iOS URL bar sliding in and out from tearing the
     book down mid-read. */
  useEffect(() => {
    let timer: number | undefined;
    let last = { w: window.innerWidth, h: window.innerHeight };

    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const modeChanged = w < 900 !== last.w < 900;
        const sizeChanged =
          Math.abs(w - last.w) > 60 || Math.abs(h - last.h) > 120;
        if (!modeChanged && !sizeChanged) return;
        last = { w, h };
        setLayoutKey((k) => k + 1);
      }, 250);
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, []);

  /* ── Draw one page onto its canvas, once ── */
  const drawPage = useCallback(async (pageNumber: number) => {
    const pdf = docRef.current;
    if (!pdf || drawnRef.current.has(pageNumber)) return;
    if (pageNumber < 1 || pageNumber > pdf.numPages) return;

    const canvas = bookRef.current?.querySelector<HTMLCanvasElement>(
      `canvas[data-page="${pageNumber}"]`
    );
    if (!canvas) return;

    drawnRef.current.add(pageNumber);

    const pdfPage = await pdf.getPage(pageNumber);
    const ratio = renderRatio();
    const unscaled = pdfPage.getViewport({ scale: 1 });
    const viewport = pdfPage.getViewport({
      scale: (sheetRef.current.width / unscaled.width) * ratio,
    });

    canvas.width = viewport.width;
    canvas.height = viewport.height;

    try {
      await pdfPage.render({ canvas, viewport }).promise;
    } catch {
      /* Book was closed mid-render. */
      drawnRef.current.delete(pageNumber);
    }
  }, []);

  /* ── Closed book sits centre-stage; open book sits square in the middle ──
     StPageFlip puts the cover in the right half of the spread, which leaves a
     gap on the left while the book is shut. Sliding the whole book left by
     half a sheet centres the cover, and taking that offset away again slides
     it right into place as the first page turns. */
  const SLIDE_MS = 380;

  const centreCover = useCallback((on: boolean) => {
    const host = bookRef.current;
    if (!host || centredRef.current === on) return;
    centredRef.current = on;
    host.style.transform = on
      ? `translateX(-${Math.round(sheetRef.current.width / 2)}px)`
      : "translateX(0)";
  }, []);

  const drawAround = useCallback(
    (pageNumber: number) => {
      for (let i = pageNumber; i <= pageNumber + PRERENDER_AHEAD; i++) {
        void drawPage(i);
      }
      /* One behind too, so flipping back is instant. */
      void drawPage(pageNumber - 1);
    },
    [drawPage]
  );

  /* ── Build the book ── */
  useEffect(() => {
    let cancelled = false;
    let loadingTask: PDFDocumentLoadingTask | null = null;

    const build = async () => {
      const pdfjs = await loadPdfjs();
      if (cancelled) return;

      loadingTask = pdfjs.getDocument({ url: file });
      const pdf = await loadingTask.promise;
      if (cancelled) return;

      docRef.current = pdf;
      setNumPages(pdf.numPages);

      const stage = stageRef.current;
      const host = bookRef.current;
      if (!stage || !host) return;

      /* Size a single sheet from the PDF's own proportions, then fit the open
         book (two sheets side by side above 900px) into the stage. */
      const first = await pdf.getPage(1);
      if (cancelled) return;
      const { width: pw, height: ph } = first.getViewport({ scale: 1 });
      const aspect = ph / pw;

      const portrait = window.innerWidth < 900;
      const sheetsAcross = portrait ? 1 : 2;
      setSpread(!portrait);

      let sheetHeight = stage.clientHeight;
      let sheetWidth = sheetHeight / aspect;
      const maxWidth = stage.clientWidth / sheetsAcross;
      if (sheetWidth > maxWidth) {
        sheetWidth = maxWidth;
        sheetHeight = sheetWidth * aspect;
      }

      sheetRef.current = { width: sheetWidth, height: sheetHeight };

      /* StPageFlip lays its pages out against the host's width, so the host
         has to be exactly the open book — otherwise the spread sits off to
         one side of the stage. */
      host.style.width = `${Math.round(sheetWidth * sheetsAcross)}px`;
      host.style.height = `${Math.round(sheetHeight)}px`;
      host.style.transition = `transform ${SLIDE_MS}ms ease-in-out`;

      /* One element per page, built outside React — StPageFlip takes these
         nodes over and moves them around, which React must not fight with. */
      host.innerHTML = "";
      for (let i = 1; i <= pdf.numPages; i++) {
        const sheet = document.createElement("div");
        sheet.className = "kws-page";
        sheet.style.background = "#fff";

        const canvas = document.createElement("canvas");
        canvas.dataset.page = String(i);
        canvas.style.width = "100%";
        canvas.style.height = "100%";
        canvas.style.display = "block";
        sheet.appendChild(canvas);

        host.appendChild(sheet);
      }

      const flip = new PageFlip(host, {
        width: Math.round(sheetWidth),
        height: Math.round(sheetHeight),
        size: "fixed",
        showCover: true,
        /* Decided here rather than left to the library, which otherwise drops
           to single-page whenever the host is a pixel under two sheets. */
        usePortrait: portrait,
        drawShadow: true,
        maxShadowOpacity: 0.5,
        flippingTime: 700,
        mobileScrollSupport: false,
        clickEventForward: false,
      });

      flip.loadFromHTML(host.querySelectorAll(".kws-page"));
      flipRef.current = flip;

      flip.on("flip", (e) => {
        const current = (e.data as number) + 1;
        setPage(current);
        pageRef.current = current;
        drawAround(current);
        /* Back at the cover: close the book up and re-centre it. */
        if (!portrait) centreCover(current === 1);
      });

      /* Sound rides the animation, not the arrow press, so dragging a corner
         sounds the same as clicking through. */
      flip.on("changeState", (e) => {
        if (e.data === "flipping" && !mutedRef.current) playFlipSound();
        /* A dragged corner starts the turn without going through goNext(), so
           get out of the centred position as soon as the drag begins. */
        if (e.data === "user_fold" || e.data === "fold_corner") {
          if (!portrait) centreCover(false);
        }
      });

      /* A rebuild after a rotation should not throw the reader back to the
         cover, so resume on whatever page they were on. `pageRef` survives the
         rebuild; on a first open it is still 1 and this is a no-op. */
      const resumeAt = Math.min(Math.max(pageRef.current, 1), pdf.numPages);
      if (resumeAt > 1) {
        flip.turnToPage(resumeAt - 1);
        if (!portrait) centreCover(false);
      } else if (!portrait) {
        centreCover(true);
      }
      drawAround(resumeAt);
    };

    build()
      .then(() => {
        if (!cancelled) setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    const drawn = drawnRef.current;
    return () => {
      cancelled = true;
      flipRef.current?.destroy();
      flipRef.current = null;
      docRef.current = null;
      drawn.clear();
      loadingTask?.destroy();
    };
  }, [file, drawAround, centreCover, layoutKey]);

  const goPrev = useCallback(() => flipRef.current?.flipPrev(), []);

  /* Opening the book is two beats: slide right out of the centred position,
     then turn the cover. Every other page just turns. */
  const goNext = useCallback(() => {
    if (centredRef.current) {
      centreCover(false);
      window.setTimeout(() => flipRef.current?.flipNext(), SLIDE_MS);
      return;
    }
    flipRef.current?.flipNext();
  }, [centreCover]);

  /* ── Keyboard shortcuts + body scroll lock while open ── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };

    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, goPrev, goNext]);

  const atStart = page <= 1;
  const atEnd = numPages > 0 && page >= numPages;

  return (
    <div
      className="fixed inset-0 z-[120] bg-charcoal/95"
      role="dialog"
      aria-modal="true"
      aria-label={title || "Newsletter"}
    >
      {/* Top bar — floated over the backdrop rather than stacked above the
          book, so the pages get the full height of the window. The book is
          narrower than the window, so nothing here covers a page. */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-4 px-5 py-3 pb-8 text-white pointer-events-none bg-gradient-to-b from-charcoal/70 to-transparent">
        <h2 className="text-sm md:text-base font-semibold truncate pt-2.5">
          {title}
        </h2>
        <div className="flex items-center gap-2 shrink-0 pointer-events-auto">
          <button
            onClick={() => setMuted((m) => !m)}
            className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center text-white/70 hover:text-white hover:border-white transition-colors"
            aria-label={muted ? "Turn page sound on" : "Turn page sound off"}
            aria-pressed={muted}
          >
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <a
            href={file}
            download
            className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center text-white/70 hover:text-white hover:border-white transition-colors"
            aria-label="Download PDF"
          >
            <Download size={18} />
          </a>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center text-white/70 hover:text-white hover:border-white transition-colors"
            aria-label="Close newsletter"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* The book — fills the window, clearing the floating bar on mobile
          where the pages run the full width. */}
      <div className="absolute inset-0 flex items-center justify-center px-4 md:px-16 pt-16 pb-12 md:py-4">
        <div
          ref={stageRef}
          className="relative w-full h-full flex items-center justify-center"
        >
          {/* The inner div is handed to StPageFlip, which adds its own class
              to it — so nothing React re-renders may touch it. */}
          <div
            className={`transition-opacity duration-500 ${
              status === "ready" ? "opacity-100" : "opacity-0"
            }`}
          >
            <div ref={bookRef} />
          </div>

          {status === "loading" && (
            <span className="absolute w-9 h-9 rounded-full border-2 border-white/25 border-t-white animate-spin" />
          )}

          {status === "error" && (
            <p className="absolute text-white/70 text-sm text-center px-6">
              This newsletter could not be opened. Please try again later.
            </p>
          )}
        </div>

        <button
          onClick={goPrev}
          disabled={atStart}
          aria-label="Previous page"
          className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 md:w-12 md:h-12 rounded-full bg-white/10 border border-white/25 text-white flex items-center justify-center transition-all hover:bg-maroon hover:border-maroon disabled:opacity-25 disabled:pointer-events-none"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={goNext}
          disabled={atEnd}
          aria-label="Next page"
          className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 md:w-12 md:h-12 rounded-full bg-white/10 border border-white/25 text-white flex items-center justify-center transition-all hover:bg-maroon hover:border-maroon disabled:opacity-25 disabled:pointer-events-none"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Page counter — bottom-left, clear of the book */}
      {numPages > 0 && (
        <div className="absolute bottom-0 inset-x-0 z-20 px-5 pt-8 pb-3 text-center md:text-left text-white/70 text-[13px] tracking-wide pointer-events-none bg-gradient-to-t from-charcoal/70 to-transparent">
          {/* On a spread both sheets are on show, so name both. */}
          {spread && page > 1 && page < numPages
            ? `Pages ${page}–${page + 1} of ${numPages}`
            : `Page ${page} of ${numPages}`}
          <span className="hidden md:inline text-white/40">
            {" "}
            · drag a corner to turn
          </span>
        </div>
      )}
    </div>
  );
}
