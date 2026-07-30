"use client";

import { useEffect, useRef, useState } from "react";
import { FileText } from "lucide-react";
import type { PDFDocumentLoadingTask } from "pdfjs-dist";
import { loadPdfjs, renderRatio } from "@/lib/pdfjs";

type Props = {
  /** Path to the PDF, e.g. "/newsletters/2024_10_kwsoct.pdf" */
  file: string;
  alt?: string;
  className?: string;
  /**
   * Fired once we know whether the PDF could be read — the parent uses this
   * to decide if the card should open the viewer on click.
   */
  onStatusChange?: (ok: boolean) => void;
};

/** Draws page 1 of a PDF into a canvas, sized to fill its parent. */
export default function PdfThumbnail({
  file,
  alt = "",
  className = "",
  onStatusChange,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  /* Kept in a ref so a changing parent callback never re-runs the render. */
  const statusCallback = useRef(onStatusChange);
  useEffect(() => {
    statusCallback.current = onStatusChange;
  }, [onStatusChange]);

  useEffect(() => {
    let cancelled = false;
    let task: PDFDocumentLoadingTask | null = null;

    const render = async () => {
      const pdfjs = await loadPdfjs();
      if (cancelled) return;

      task = pdfjs.getDocument({ url: file });
      const pdf = await task.promise;
      const page = await pdf.getPage(1);

      const canvas = canvasRef.current;
      if (cancelled || !canvas) return;

      const width = canvas.parentElement?.clientWidth || 400;
      const ratio = renderRatio();
      const unscaled = page.getViewport({ scale: 1 });
      const viewport = page.getViewport({
        scale: (width / unscaled.width) * ratio,
      });

      canvas.width = viewport.width;
      canvas.height = viewport.height;
      await page.render({ canvas, viewport }).promise;
    };

    render()
      .then(() => {
        if (cancelled) return;
        setStatus("ready");
        statusCallback.current?.(true);
      })
      .catch(() => {
        if (cancelled) return;
        setStatus("error");
        statusCallback.current?.(false);
      });

    return () => {
      cancelled = true;
      task?.destroy();
    };
  }, [file]);

  return (
    <div className={`relative overflow-hidden bg-white ${className}`}>
      <canvas
        ref={canvasRef}
        aria-label={alt || undefined}
        className={`w-full h-full object-contain transition-opacity duration-500 ${
          status === "ready" ? "opacity-100" : "opacity-0"
        }`}
      />

      {status === "loading" && (
        <div className="absolute inset-0 flex items-center justify-center bg-light-gray">
          <span className="w-7 h-7 rounded-full border-2 border-maroon/25 border-t-maroon animate-spin" />
        </div>
      )}

      {status === "error" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-light-gray text-warm-gray/80 px-4 text-center">
          <FileText size={26} className="opacity-60" />
          <span className="text-xs font-medium">Edition coming soon</span>
        </div>
      )}
    </div>
  );
}
