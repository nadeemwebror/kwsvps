"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, MoveRight } from "lucide-react";
import { OPEN_HOUSE_POPUP_SEEN_KEY } from "@/lib/open-house";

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

const REGISTER_LINK = "/admissions/open-house";
/** Long enough that the hero has painted and the page doesn't open mid-jump. */
const DELAY_MS = 1500;
/* Also set by the registration page on a successful submit, so a parent who
   has just registered is not sent home and immediately asked to register. */
const SEEN_KEY = OPEN_HOUSE_POPUP_SEEN_KEY;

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
          clicks from bubbling out to it.

          Sized to roughly half the footprint it started at (max-w-2xl, 672px).
          The reduction is spent on the furniture — padding, the logo, the
          headline and the gaps — rather than spread evenly across everything: a
          flat 50% would have taken the body copy to ~8px and the CTA label to
          ~7px, well under a readable floor, and the CTA is the whole point of
          the card. So type comes down only slightly and the space around it
          comes down a lot. */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative my-auto w-full max-w-md rounded-lg border border-gold/45 bg-[#faf3e3] px-5 py-8 text-center shadow-2xl sm:px-9 sm:py-10"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={dismiss}
          aria-label="Close"
          className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full text-maroon transition-colors hover:bg-maroon/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
        >
          <X size={18} strokeWidth={2.5} />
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
          className="mx-auto h-auto w-[150px] sm:w-[170px]"
        />

        <div aria-hidden className="mx-auto my-5 h-px w-16 bg-gold/70" />

        <h2
          id="open-house-title"
          className="text-maroon text-[1.6rem] leading-none tracking-[0.06em] sm:text-[1.9rem]"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          OPEN HOUSE
        </h2>
        <p className="mt-2.5 text-maroon text-[0.8rem] font-semibold tracking-[0.28em] sm:text-[0.85rem]">
          26 SEPTEMBER 2026
        </p>

        <p
          className="mt-5 text-[0.92rem] leading-[1.65] text-charcoal/90 sm:text-[0.95rem]"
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
          className="mt-6 inline-flex items-center gap-2.5 rounded-md bg-maroon px-6 py-3 text-[0.8rem] font-bold uppercase tracking-[0.16em] text-white shadow-lg transition-colors hover:bg-maroon-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf3e3] sm:text-[0.82rem]"
        >
          {/* MoveRight rather than ArrowRight: its shaft runs the full width of
              the icon box, so the arrow reads as a long stroke pointing at the
              label instead of a compact chevron with a stub behind it. */}
          <MoveRight
            size={24}
            strokeWidth={2}
            aria-hidden
            className="animate-nudge-right shrink-0"
          />
          Register for the Open House
        </Link>

        {/* Gold rules either side of the closing line */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <span aria-hidden className="h-px w-10 bg-gold/70 sm:w-12" />
          {/* Same treatment as the date line above — maroon, and the card's
              default sans rather than the serif the body copy uses, so the two
              short lines that bracket the card read as one pair. Carries no
              `style` prop at all: that is what picks up the sans, since the
              serif here was an inline font-family, not a class. */}
          <span className="text-maroon text-[0.8rem] font-semibold tracking-[0.28em] sm:text-[0.85rem]">
            Admissions Open 27–28
          </span>
          <span aria-hidden className="h-px w-12 bg-gold/70 sm:w-16" />
        </div>
      </div>
    </div>
  );
}
