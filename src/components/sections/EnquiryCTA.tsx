"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { REGISTRATION_URL } from "@/lib/constants";

/** Pages that skip this card: home closes with its own AdmissionCTA, and the
 *  wing pages close without a CTA. */
const HIDDEN_ON = new Set([
  "/",
  "/academics/foundation-school",
  "/academics/preparatory-school",
  "/academics/middle-school",
  "/academics/senior-school",
]);

/**
 * Standard closing card, rendered from the site layout on every page except
 * those in HIDDEN_ON. Buttons mirror the right-edge action tabs in the Navbar:
 * Enquire Now is taupe, Apply Now is maroon.
 */
export default function EnquiryCTA() {
  const pathname = usePathname();
  if (HIDDEN_ON.has(pathname)) return null;

  return (
    <section className="bg-light-gray py-16 md:pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 px-8 py-12 md:px-14 md:py-14 flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-12">
          <div className="flex-1">
            <h2 className="font-serif text-charcoal text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Come and see the school for yourself.
            </h2>
            <p className="text-warm-gray text-base md:text-lg leading-relaxed">
              Admissions are open for Nursery to Class IX. Send an enquiry and
              our team replies within one working day.
            </p>
          </div>
          <div className="flex gap-4 flex-wrap shrink-0">
            <Link
              href="/admissions/enquiry"
              className="inline-flex items-center gap-2 bg-taupe text-white font-semibold px-8 py-4 rounded-full hover:bg-taupe-dark transition-all shadow-lg"
            >
              Enquire Now
            </Link>
            <a
              href={REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-maroon text-white font-semibold px-8 py-4 rounded-full hover:bg-maroon-dark transition-all shadow-lg"
            >
              Apply Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
