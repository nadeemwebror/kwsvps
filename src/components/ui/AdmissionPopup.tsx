"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, MoveRight } from "lucide-react";

/*
 * The Open House invitation that greets visitors on the home page.
 *
 * Built as markup rather than a flat creative: the date and the copy change
 * every intake, and a JPEG would mean a trip to a designer each time, would sit
 * unreadable behind a screen reader, and would soften on a high-DPI phone. The
 * only image here is the logo.
 *
 * Shown once per browsing session. The card is an interruption, and a visitor
 * who has dismissed it and gone on to read three pages does not need it again —
 * sessionStorage forgets when the tab closes, so the next visit still sees it.
 */

const REGISTER_LINK = "/admissions/enquiry";
/** Long enough that the hero has painted and the page doesn't open mid-jump. */
const DELAY_MS = 1500;
const SEEN_KEY = "kws:open-house-popup-seen";

export default function AdmissionPopup() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  /* Whatever had focus before the dialog opened, so it can be handed back. */
  const returnFocusRef = useRef<Element | null>(null);

  useEffect(() => {
    if (sessionStorage.getItem(SEEN_KEY)) return;
    const timer = setTimeout(() => setOpen(true), DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  /* Dismissing is remembered for the session however it happens — close
     button, backdrop, Escape or following the link. */
  const dismiss = () => {
    sessionStorage.setItem(SEEN_KEY, "1");
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;

    returnFocusRef.current = document.activeElement;
    closeRef.current?.focus();

    // The page behind a modal should not scroll under it.
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
      (returnFocusRef.current as HTMLElement | null)?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="open-house-title"
      onClick={dismiss}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 p-4 animate-[fadeIn_200ms_ease-out]"
    >
      {/* The card. The handler above closes on the backdrop, so this stops
          clicks from bubbling out to it. */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative my-auto w-full max-w-2xl rounded-lg border border-gold/45 bg-[#faf3e3] px-6 py-12 text-center shadow-2xl sm:px-14 sm:py-16"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={dismiss}
          aria-label="Close"
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full text-maroon transition-colors hover:bg-maroon/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
        >
          <X size={22} strokeWidth={2.5} />
        </button>

        {/* The colour lockup — the white one in the header would vanish on
            cream. It carries "Be more. Be better." itself, so the tagline is
            not repeated underneath. */}
        <Image
          src="/kws_logo_old.png"
          alt="Khaitan World School"
          width={413}
          height={116}
          priority
          className="mx-auto h-auto w-[240px] sm:w-[300px]"
        />

        <div aria-hidden className="mx-auto my-8 h-px w-24 bg-gold/70" />

        <h2
          id="open-house-title"
          className="text-maroon text-[2.5rem] leading-none tracking-[0.06em] sm:text-[3.2rem]"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          OPEN HOUSE
        </h2>
        <p className="mt-4 text-maroon text-base font-semibold tracking-[0.28em] sm:text-lg">
          26 SEPTEMBER 2026
        </p>

        <p
          className="mt-8 text-[1.02rem] leading-[1.8] text-charcoal/90 sm:text-[1.12rem]"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          We warmly invite prospective parents to our Open House on{" "}
          <span className="text-maroon font-semibold">
            Saturday, 26 September 2026
          </span>{" "}
          to experience how Khaitan World School nurtures happy and confident
          learners. Meet our educators, explore our learning spaces and
          experience a school where every child is encouraged to{" "}
          <span className="text-maroon font-semibold">Be More. Be Better.</span>
        </p>

        <Link
          href={REGISTER_LINK}
          onClick={dismiss}
          className="mt-10 inline-flex items-center gap-3.5 rounded-md bg-maroon px-9 py-4 text-[0.85rem] font-bold uppercase tracking-[0.16em] text-white shadow-lg transition-colors hover:bg-maroon-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf3e3] sm:text-[0.95rem]"
        >
          {/* MoveRight rather than ArrowRight: its shaft runs the full width of
              the icon box, so the arrow reads as a long stroke pointing at the
              label instead of a compact chevron with a stub behind it. */}
          <MoveRight
            size={38}
            strokeWidth={2}
            aria-hidden
            className="animate-nudge-right shrink-0"
          />
          Register for the Open House
        </Link>

        {/* Gold rules either side of the closing line */}
        <div className="mt-9 flex items-center justify-center gap-4">
          <span aria-hidden className="h-px w-12 bg-gold/70 sm:w-16" />
          <span
            className="text-charcoal/80 text-base italic"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Admissions Open 27–28
          </span>
          <span aria-hidden className="h-px w-12 bg-gold/70 sm:w-16" />
        </div>
      </div>
    </div>
  );
}
