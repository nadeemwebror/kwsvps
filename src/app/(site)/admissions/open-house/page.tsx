"use client";

import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  ArrowRight,
  ArrowLeft,
  CalendarDays,
  Clock,
  MapPin,
  Check,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { OPEN_HOUSE_POPUP_SEEN_KEY } from "@/lib/open-house";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

/* Same field styling as the admission enquiry form, including the deliberate
   `text-base`: iOS Safari zooms in on a focused field whose text is under 16px
   and never zooms back out, leaving the rest of the form off-screen mid-fill. */
const FIELD_CLS =
  "w-full min-h-[44px] px-4 py-3 text-base rounded-xl border border-gray-200 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none transition-all bg-white";

const LABEL_CLS = "block text-sm font-medium text-charcoal mb-2";

/* The event details, shown above the form. Kept as data rather than inline
   markup so the three rows stay consistent with each other and are edited in
   one place when the date or venue changes. */
const DETAILS = [
  { Icon: CalendarDays, label: "Date", value: "Saturday, 26 September 2026" },
  { Icon: Clock, label: "Time", value: "10:30 AM onwards" },
  { Icon: MapPin, label: "Venue", value: "Raj Nagar Extension, Meerut Road, NH-58" },
] as const;

export default function OpenHouseRegistrationPage() {
  const [formStatus, setFormStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [formError, setFormError] = useState("");
  const router = useRouter();
  const closeRef = useRef<HTMLButtonElement>(null);
  /* Whatever had focus before the dialog opened, so it can be handed back —
     otherwise closing drops focus to the top of the document. */
  const returnFocusRef = useRef<Element | null>(null);

  const confirmed = formStatus === "success";

  /* Dismissing the confirmation sends the visitor to the home page rather than
     back to the form they have just completed — an empty form under a dialog
     they only closed reads as an invitation to fill it in again.

     The dialog is deliberately left mounted while the navigation resolves. It
     stays on screen until the home page paints, instead of flashing the blank
     form in between. `confirmed` is never set back to "idle": there is nothing
     to return to. */
  const dismissConfirmation = useCallback(() => {
    router.push("/");
  }, [router]);

  /* Modal housekeeping, mirroring the Open House popup on the home page:
     focus moves into the dialog, the page behind it stops scrolling, and
     Escape closes it. Without the scroll lock the form scrolls under the
     backdrop on a phone, which reads as the page having jumped. */
  useEffect(() => {
    if (!confirmed) return;

    returnFocusRef.current = document.activeElement;
    closeRef.current?.focus();

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismissConfirmation();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      /* Restoring the scroll lock matters more than usual here: this cleanup
         runs as the route changes, and leaving overflow:hidden behind would
         land the visitor on a home page that cannot be scrolled. */
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
      (returnFocusRef.current as HTMLElement | null)?.focus?.();
    };
  }, [confirmed, dismissConfirmation]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    setFormStatus("submitting");
    setFormError("");

    try {
      const res = await fetch("/api/open-house", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          parentName: fd.get("parentName"),
          childName: fd.get("childName"),
          parentEmail: fd.get("parentEmail"),
          parentPhone: fd.get("parentPhone"),
          currentSchool: fd.get("currentSchool") || "",
          pinCode: fd.get("pinCode"),
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error || "Registration failed");

      /* Marks the home-page invitation as seen. Dismissing the popup normally
         sets this, but a parent who reached this form from a shared link never
         saw it — and without this they are redirected home on "Done" and
         immediately invited to register for the event they just registered
         for. Wrapped because Safari's private mode throws on sessionStorage,
         and a storage failure must not turn a successful registration into an
         error. */
      try {
        sessionStorage.setItem(OPEN_HOUSE_POPUP_SEEN_KEY, "1");
      } catch {
        /* Not worth surfacing — the worst case is one redundant popup. */
      }

      setFormStatus("success");
      form.reset();
    } catch (err) {
      setFormStatus("error");
      setFormError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <>
      {/* No image banner on this page. It is a form first — the photo hero the
          other admissions pages open with pushed the first field below the fold
          on a phone, and the visitor arriving here has already been sold by the
          popup they clicked. The title is plain text on the page background;
          `animate` rather than `whileInView` because it is above the fold and
          would otherwise wait for a scroll that never comes. */}
      <section className="bg-light-gray py-10 md:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Link
            href="/admissions"
            className="inline-flex items-center min-h-11 gap-2 text-maroon hover:text-maroon-dark transition-colors text-sm font-medium mb-6"
          >
            <ArrowLeft size={16} />
            Back to Admissions
          </Link>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="font-heading text-charcoal font-bold text-3xl min-[380px]:text-4xl md:text-5xl tracking-tight"
          >
            Open House
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="text-warm-gray text-lg max-w-2xl mt-3 mb-8"
          >
            Register below to join us on Saturday, 26 September 2026 and see the
            school for yourself.
          </motion.p>

          {/* Date, time and venue restated above the fields. Someone arriving
              from the popup has seen the date and nothing else; someone
              arriving from a shared link has seen none of it. With the
              confirmation email switched off, this block and the dialog after
              submitting are the only places a parent can read the details.

              Three columns from sm, stacked below it. The venue is much longer
              than the other two, so each cell is `items-start` — centring them
              would leave the date and time icons floating against a two-line
              address. */}
      
          <motion.form
            {...fadeUp}
            className="bg-[#faf7f2] rounded-3xl px-5 py-6 sm:px-8 md:px-12 md:py-8 shadow-sm"
            onSubmit={handleSubmit}
          >
            <h3 className="font-heading text-charcoal text-xl font-bold mb-1">
              Your Details
            </h3>
            <div className="h-px w-12 bg-gold mb-6" />

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="parentName" className={LABEL_CLS}>
                  Parent&apos;s Full Name *
                </label>
                <input
                  id="parentName"
                  type="text"
                  name="parentName"
                  required
                  autoComplete="name"
                  className={FIELD_CLS}
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label htmlFor="childName" className={LABEL_CLS}>
                  Child&apos;s Full Name *
                </label>
                <input
                  id="childName"
                  type="text"
                  name="childName"
                  required
                  className={FIELD_CLS}
                  placeholder="Your child's full name"
                />
              </div>

              <div>
                <label htmlFor="parentEmail" className={LABEL_CLS}>
                  Parent&apos;s Email *
                </label>
                <input
                  id="parentEmail"
                  type="email"
                  name="parentEmail"
                  required
                  autoComplete="email"
                  className={FIELD_CLS}
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="parentPhone" className={LABEL_CLS}>
                  Parent&apos;s Phone *
                </label>
                <input
                  id="parentPhone"
                  type="tel"
                  name="parentPhone"
                  required
                  autoComplete="tel"
                  className={FIELD_CLS}
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>

              <div>
                <label htmlFor="currentSchool" className={LABEL_CLS}>
                  Child&apos;s Current School
                </label>
                <input
                  id="currentSchool"
                  type="text"
                  name="currentSchool"
                  className={FIELD_CLS}
                  placeholder="Leave blank if not yet at school"
                />
              </div>

              <div>
                <label htmlFor="pinCode" className={LABEL_CLS}>
                  PIN Code *
                </label>
                <input
                  id="pinCode"
                  type="text"
                  name="pinCode"
                  required
                  inputMode="numeric"
                  pattern="\d{6}"
                  title="6-digit PIN code"
                  autoComplete="postal-code"
                  className={FIELD_CLS}
                  placeholder="PIN code"
                />
              </div>
            </div>

            {/* Success is confirmed by the dialog below rather than an inline
                message — the form is long enough that a note under the button
                can land off-screen on a phone, leaving a submit that looks
                like it did nothing. */}
            <div className="mt-8 text-center">
              {formStatus === "error" && (
                <p className="mb-4 bg-red-50 text-red-800 border border-red-200 rounded-xl px-6 py-3 inline-block">
                  {formError}
                </p>
              )}
              <div>
                <button
                  type="submit"
                  disabled={formStatus === "submitting"}
                  className="inline-flex items-center gap-2 bg-maroon text-white rounded-full px-10 py-4 font-semibold text-lg hover:bg-maroon-dark transition-colors shadow-md hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {formStatus === "submitting"
                    ? "Registering..."
                    : "Register for the Open House"}
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </motion.form>

          {/* `min-w-0` on the text column is what stops the overflow: a flex
              item defaults to min-width:auto, so the unbreakable 26-character
              email address would force the card wider than a 320px screen
              instead of wrapping. */}
          <div className="grid md:grid-cols-2 gap-4 sm:gap-6 mt-12">
            <a
              href="tel:+919289121401"
              className="flex min-w-0 items-center gap-4 bg-[#faf7f2] rounded-2xl px-4 sm:px-6 py-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-maroon/10 rounded-xl flex items-center justify-center shrink-0">
                <Phone size={20} className="text-maroon" />
              </div>
              <div className="min-w-0">
                <p className="text-sm text-warm-gray">Call Admissions</p>
                <p className="font-semibold text-charcoal">+91-9289121401</p>
              </div>
            </a>
            <a
              href="mailto:admissions@khaitanworld.com"
              className="flex min-w-0 items-center gap-4 bg-[#faf7f2] rounded-2xl px-4 sm:px-6 py-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-maroon/10 rounded-xl flex items-center justify-center shrink-0">
                <Mail size={20} className="text-maroon" />
              </div>
              <div className="min-w-0">
                <p className="text-sm text-warm-gray">Email Us</p>
                <p className="font-semibold text-charcoal">
                  admissions@khaitanworld.com
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ── Registration confirmed ──────────────────────────────────────────
          Stands in for the confirmation email, which is switched off in
          /api/open-house — so this is the only acknowledgement a parent gets,
          and it carries the date and the contact details rather than just
          saying "thank you". */}
      {confirmed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="registered-title"
          onClick={dismissConfirmation}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 p-4 animate-[fadeIn_200ms_ease-out]"
        >
          {/* The backdrop above closes on click, so the card stops clicks from
              bubbling out to it. */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-md rounded-lg border border-gold/45 bg-[#faf3e3] px-5 py-8 text-center shadow-2xl sm:px-9 sm:py-10"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={dismissConfirmation}
              aria-label="Close"
              className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full text-maroon transition-colors hover:bg-maroon/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
            >
              <X size={18} strokeWidth={2.5} />
            </button>

            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-maroon/10">
              <Check size={28} strokeWidth={2.5} className="text-maroon" />
            </div>

            <div aria-hidden className="mx-auto my-5 h-px w-16 bg-gold/70" />

            <h2
              id="registered-title"
              className="text-maroon text-[1.6rem] leading-none tracking-[0.06em] sm:text-[1.9rem]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              YOU&apos;RE REGISTERED
            </h2>
            {/* The message is the whole card now — the date line and the
                date/time/venue list that used to sit here were removed, so this
                is the only body copy. Those details still live on the form
                itself, which is where a parent reads them before registering. */}
            <div
              className="mt-5 space-y-3 text-[0.92rem] leading-[1.65] text-charcoal/90 sm:text-[0.95rem]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              <p>
              Thank you for registering for the Khaitan World School Open House for the academic session 2027–28. 
              We are delighted to have you join us! 
              </p>
              <p>
              Our team will get in touch with you shortly to 
              share all the details regarding the session.
              </p>
              <p>
              We look forward to welcoming you and walking you through 
              the Khaitan World School learning experience.
              </p>
            </div>

            <button
              type="button"
              onClick={dismissConfirmation}
              className="mt-6 inline-flex items-center gap-2.5 rounded-md bg-maroon px-6 py-3 text-[0.8rem] font-bold uppercase tracking-[0.16em] text-white shadow-lg transition-colors hover:bg-maroon-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf3e3] sm:text-[0.82rem]"
            >
              Done
            </button>

            <div className="mt-6 flex items-center justify-center gap-3">
              <span aria-hidden className="h-px w-10 bg-gold/70 sm:w-12" />
              <span
                className="text-charcoal/80 text-[0.85rem]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Be More. Be Better.
              </span>
              <span aria-hidden className="h-px w-10 bg-gold/70 sm:w-12" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
