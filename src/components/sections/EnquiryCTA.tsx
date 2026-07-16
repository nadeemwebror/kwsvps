"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { REGISTRATION_URL } from "@/lib/constants";

/** Home closes with its own AdmissionCTA section, so it skips this card. */
const HIDDEN_ON = new Set(["/"]);

/**
 * Standard closing card, rendered from the site layout on every page except
 * those in HIDDEN_ON. Buttons mirror the right-edge action tabs in the Navbar:
 * Enquire Now is taupe, Apply Now is maroon.
 */
export default function EnquiryCTA() {
  const pathname = usePathname();
  if (HIDDEN_ON.has(pathname)) return null;

  return (
    <section className="bg-light-gray py-10 md:pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 px-8 py-7 md:px-12 md:py-8 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12">
          <div className="flex-1">
            <h2 className="font-serif text-charcoal text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight mb-2">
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
              className="inline-flex items-center gap-2 bg-taupe text-white font-semibold px-7 py-3 rounded-full hover:bg-taupe-dark transition-all shadow-lg"
            >
              Enquire Now
            </Link>
            <a
              href={REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-maroon text-white font-semibold px-7 py-3 rounded-full hover:bg-maroon-dark transition-all shadow-lg"
            >
              Apply Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
