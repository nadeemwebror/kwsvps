"use client";

import { motion } from "framer-motion";
import { HERO_VIDEO_DESKTOP, HERO_VIDEO_MOBILE } from "@/lib/constants";

/*
 * Replica of the reference hero (khaitan-world-ghaziabad.vercel.app).
 * Fonts: Fraunces 800 for the headline, Instrument Sans for everything else.
 * Colors, gradients, chip/button styles are lifted from the reference's
 * computed CSS — keep them in sync with that site, not the theme tokens.
 */

const CHIPS = [
  "CBSE affiliated",
  "Nursery to Class X",
  "Times School Survey #1, Innovators",
  "Education World India ranked",
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.7, ease: "easeOut" as const },
});

export default function Hero() {
  return (
    <section
      id="content"
      className="relative w-full overflow-hidden bg-[#faf7f2] md:bg-[#221d22] md:h-hero md:min-h-[600px]"
      style={{ fontFamily: "var(--font-instrument), sans-serif" }}
    >
      {/* On a phone the film is a banner in the flow — a 2:1 letterbox with the
          copy stacked underneath it. From md up it goes back to being the
          background of the whole section, with the copy laid over it. */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative aspect-2/1 w-full bg-[#221d22] md:absolute md:inset-0 md:aspect-auto"
      >
        {/* Phones get the 8.4MB encode instead of the 17MB desktop one — the
            mobile file already existed but nothing referenced it, so every
            phone was pulling the full-size video over mobile data. The browser
            picks the first <source> whose media query matches, so the narrow
            case has to come first. */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source
            src={HERO_VIDEO_MOBILE}
            media="(max-width: 767px)"
            type="video/mp4"
          />
          <source src={HERO_VIDEO_DESKTOP} type="video/mp4" />
        </video>

        {/* Light scrim — darkest at the bottom-left where the copy sits, so the
            headline stays legible over any frame of the video. It lives inside
            the video block rather than beside it: below md the copy has moved
            out from over the film, and a scrim spanning the whole section would
            then be tinting the cream panel as well. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-tr from-black/35 via-black/12 to-black/0"
        />
      </motion.div>

      {/* Content — left-aligned, nudged up toward center with slight left padding.
          The 56px indent is a desktop flourish; on a 320px screen it was eating
          nearly a fifth of the width, so the copy only starts stepping in from
          sm upward.

          Below md this sits under the video on the cream page background, so
          the copy flips to charcoal; the marker swipe on "boutique" is drawn
          for a light ground and only reads there. From md up it is overlaid on
          the film again and goes back to near-white. `justify-end` only bites
          on desktop, where the block is given the section's full height. */}
      <div className="relative z-10 md:h-full max-w-7xl mx-auto px-5 sm:pl-14 sm:pr-6 md:pl-20 flex flex-col justify-end pt-8 pb-10 sm:pt-10 sm:pb-20 md:pt-0 md:pb-24">
        {/* Everything below sm is a step down from the sm sizes, so the copy
            block stays short enough to keep the video and the headline on one
            screen together. Nothing from sm up changes. */}
        <motion.h1
          {...fadeUp(0.35)}
          className="text-charcoal md:text-[#faf7f2] font-extrabold text-[1.55rem] min-[380px]:text-[1.8rem] sm:text-[3.2rem] md:text-[3.8rem] lg:text-[4.4rem] leading-[1.12] sm:leading-[1.02] tracking-[-0.02em] max-w-[12em]"
          style={{ fontFamily: "var(--font-fraunces), serif" }}
        >
          Ghaziabad&apos;s first{" "}
          <span className="relative inline-block whitespace-nowrap">
            {/* Marker swipe — translucent red block, slightly rotated */}
            <span
              aria-hidden="true"
              className="absolute rounded-[6px] bg-[#c11f25]/16 -rotate-[1.6deg]"
              style={{
                top: "0.4em",
                bottom: "0.06em",
                left: "-0.14em",
                right: "-0.14em",
              }}
            />
            <span className="relative z-[1] text-[#8f151a]">boutique</span>
          </span>{" "}
          school.
        </motion.h1>

        <motion.p
          {...fadeUp(0.5)}
          className="mt-2.5 sm:mt-6 max-w-[34rem] text-[0.85rem] sm:text-[1.05rem] md:text-[1.2rem] leading-[1.5] sm:leading-[1.6] text-charcoal/85 md:text-[#faf6f2]/92"
        >
          At Khaitan World School we follow a flexible,
          dynamic and outcome-driven approach, so every child learns with joy
          and grows into a whole, future-ready human being.
        </motion.p>

        {/* Credential chips */}
        <motion.ul {...fadeUp(0.65)} className="mt-3 sm:mt-8 flex flex-wrap gap-1.5 sm:gap-2">
          {CHIPS.map((chip) => (
            <li
              key={chip}
              className="rounded-full border border-white/25 bg-maroon px-2 py-[3px] text-[0.68rem] sm:px-[11px] sm:py-[5px] sm:text-[0.8rem] font-semibold leading-[1.5] text-[#faf7f2]"
            >
              {chip}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
