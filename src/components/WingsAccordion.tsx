"use client";

import { useState } from "react";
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

/**
 * Only the active panel animates its text in; clearing the active panel snaps
 * the text back with no transition, matching the source accordion.
 */
const revealed = "opacity-100 visible translate-y-0 transition-all duration-300 delay-300";
const hiddenTitle = "opacity-0 invisible -translate-y-[60px]";
const hiddenText = "opacity-0 invisible translate-y-[60px]";

export default function WingsAccordion({ wings }: { wings: Program[] }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    /* Stacks into full-width bands on phones. Left as a row, the three wings
       split a 320px screen into ~87px-wide by 580px-tall slivers, which no
       title or description could be read in. The flex-grow interaction is
       direction-agnostic, so an active panel simply grows taller instead of
       wider and the behaviour carries over unchanged. */
    <div className="flex flex-col md:flex-row h-[600px] overflow-hidden md:h-[280px]">
      {wings.map((wing) => {
        const isActive = active === wing.slug;
        return (
          <Link
            key={wing.slug}
            href={`/academics/${wing.slug}`}
            aria-label={`View ${wing.title} details`}
            style={{ flex: isActive ? "3 1 0%" : "1", transition: "flex .4s" }}
            className="relative m-2.5 overflow-hidden rounded-[10px]"
            onMouseEnter={() => setActive(wing.slug)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(wing.slug)}
            onBlur={() => setActive(null)}
            onClick={(e) => {
              // First tap on a touch device reveals the panel; the next one follows the link.
              if (!isActive) {
                e.preventDefault();
                setActive(wing.slug);
              }
            }}
          >
            <Image
              src={wing.heroImage}
              alt={wing.title}
              fill
              /* Full-bleed once the panels stack, so the old 25vw hint would
                 have fetched an image a quarter of the width it is drawn at. */
              sizes="(max-width: 767px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover"
            />

            {/* Scrim */}
            <div
              className={`absolute inset-0 z-0 transition-all duration-300 ease-in-out ${
                isActive ? "bg-black/50" : "bg-transparent"
              }`}
            />

            {/* Bottom bar */}
            <div className="absolute bottom-0 left-0 w-full bg-black/80 p-2.5 font-lobster font-bold">
              &nbsp;
            </div>

            <div className="absolute inset-0 flex items-end justify-start px-2.5 text-left">
              <div className="z-[1]">
                <h3
                  className={`mt-2 mb-4 font-lobster text-[20px] leading-[1.2] font-semibold text-white md:text-[2rem] ${
                    isActive ? revealed : hiddenTitle
                  }`}
                >
                  {wing.title}
                </h3>
                <p
                  className={`mb-0 text-[14px] leading-[20px] text-white md:text-[16px] lg:leading-normal ${
                    isActive ? revealed : hiddenText
                  }`}
                >
                  {panelText(wing)}
                </p>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
