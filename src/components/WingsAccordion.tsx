"use client";

import Link from "next/link";
import Image from "next/image";
import type { Program } from "@/lib/programs";

/** Joins the tagline and card description into the single line the panels show. */
function panelText(program: Program) {
  const tagline = /[.!?]$/.test(program.tagline)
    ? program.tagline
    : `${program.tagline}.`;
  return `${tagline} ${program.cardDescription}`;
}

export default function WingsAccordion({ wings }: { wings: Program[] }) {
  return (
    <>
      {/* Horizontal accordion — panels grow on hover, revealing the overlay text */}
      <div className="hidden md:flex h-[280px] overflow-hidden">
        {wings.map((wing) => (
          <Link
            key={wing.slug}
            href={`/academics/${wing.slug}`}
            className="group relative flex-1 hover:flex-[3_1_0%] m-2.5 overflow-hidden rounded-[10px] transition-[flex] duration-[400ms]"
            aria-label={`View ${wing.title} details`}
          >
            <Image
              src={wing.heroImage}
              alt={wing.title}
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-transparent transition-all duration-300 ease-in-out group-hover:bg-black/50" />

            <div className="absolute inset-0 z-[1] flex items-end justify-start px-2.5 pb-5 text-left">
              <div>
                <h3 className="invisible -translate-y-[60px] font-heading text-2xl font-semibold text-white opacity-0 transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-hover:delay-300 group-hover:duration-300">
                  {wing.title}
                </h3>
                <p className="invisible translate-y-[60px] text-base leading-5 text-white opacity-0 transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-hover:delay-300 group-hover:duration-300">
                  {panelText(wing)}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Mobile — stacked panels with the text always visible */}
      <div className="flex flex-col gap-4 md:hidden">
        {wings.map((wing) => (
          <Link
            key={wing.slug}
            href={`/academics/${wing.slug}`}
            className="relative h-[200px] overflow-hidden rounded-[10px]"
            aria-label={`View ${wing.title} details`}
          >
            <Image
              src={wing.heroImage}
              alt={wing.title}
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute inset-0 flex flex-col justify-end p-4 text-left">
              <h3 className="font-heading text-xl font-semibold text-white">
                {wing.title}
              </h3>
              <p className="text-sm leading-5 text-white">{panelText(wing)}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
