"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { X } from "lucide-react";

/*
 * The admissions creative that greets visitors on the home page, matching the
 * one on khaitanworld.com: the artwork centred on a dark scrim, a red close
 * button on its top-right corner, and the whole creative linking through to the
 * enquiry form.
 *
 * Shown once per browsing session rather than on every page load. The creative
 * is an interruption, and a visitor who has already dismissed it and gone on to
 * read three pages does not need it again — sessionStorage forgets when the tab
 * closes, so the next visit still sees it.
 */

const POPUP_IMAGE = "/assets/admissions-popup.jpg";
const POPUP_LINK = "/admissions/enquiry";
/** Long enough that the hero has painted and the page doesn't open mid-jump. */
const DELAY_MS = 1500;
const SEEN_KEY = "kws:admissions-popup-seen";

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
      aria-label="Admissions open — enquire now"
      onClick={dismiss}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-5 animate-[fadeIn_200ms_ease-out]"
    >
      {/* The creative itself. The click handler above closes on the backdrop,
          so the panel stops clicks from bubbling out to it. */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[420px]"
      >
        <Link href={POPUP_LINK} onClick={dismiss} className="block">
          <Image
            src={POPUP_IMAGE}
            alt="Admissions open for session 2027-28 at Khaitan World School — enquire now"
            width={600}
            height={600}
            priority
            className="w-full h-auto rounded-sm shadow-2xl"
          />
        </Link>

        <button
          ref={closeRef}
          type="button"
          onClick={dismiss}
          aria-label="Close"
          className="absolute -top-3 -right-2 grid h-7 w-7 place-items-center rounded-md bg-[#bf1b22] text-white shadow-lg transition-colors hover:bg-maroon-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X size={16} strokeWidth={3} />
        </button>
      </div>
    </div>
  );
}
