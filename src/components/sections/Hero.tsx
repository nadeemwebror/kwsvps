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
      className="relative w-full overflow-hidden bg-[#221d22] flex flex-col justify-end min-h-[100vw] md:min-h-[600px] md:h-hero"
      style={{ fontFamily: "var(--font-instrument), sans-serif" }}
    >
      {/* The film is the background of the section at every size, with the copy
          laid over it. On a phone the section is a square — `min-h-[100vw]`
          rather than a fixed aspect ratio, so that on a narrow screen where the
          copy is taller than the square the section grows to fit it instead of
          clipping the chips off the bottom. The video is object-cover, so it
          just crops a little more when that happens. */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="absolute inset-0 bg-[#221d22]"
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
            headline stays legible over any frame of the video. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-tr from-black/35 via-black/12 to-black/0"
        />

        {/* A second, stronger scrim for phones only. The diagonal one above
            fades to nothing towards the right, which is fine on a wide screen
            where the copy stops around the halfway mark — but in a square the
            paragraph and the chips run the full width, and the chip row in
            particular ends up over the bright right-hand side of the frame.
            This lifts the bottom band on its own without touching desktop. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent md:hidden"
        />
      </motion.div>

      {/* Content — left-aligned, nudged up toward center with slight left padding.
          The 56px indent is a desktop flourish; on a 320px screen it was eating
          nearly a fifth of the width, so the copy only starts stepping in from
          sm upward.

          The copy is overlaid on the film at every size now, so it is near-white
          throughout. The section itself is the flex column that pins this block
          to the bottom — it is the only child in the flow, since the video is
          absolutely positioned behind it.

          `shrink-0` is what makes the square soft rather than hard. A flex item
          under a container with a definite min-height will happily compress and
          spill its own content out past its padding; without this the chips got
          squeezed against the bottom edge on a narrow screen while the section
          stayed stubbornly square. Refusing to shrink pushes the section past
          100vw instead, which is the behaviour the min-height was chosen for. */}
      <div className="relative z-10 shrink-0 max-w-7xl mx-auto w-full px-5 sm:pl-14 sm:pr-6 md:pl-20 flex flex-col justify-end pt-8 pb-10 sm:pt-10 sm:pb-20 md:pt-0 md:pb-24">
        {/* Everything below sm is a step down from the sm sizes, so the copy
            block stays short enough to sit inside the square without pushing it
            taller. Nothing from sm up changes. */}
        <motion.h1
          {...fadeUp(0.35)}
          className="text-[#faf7f2] font-extrabold text-[1.55rem] min-[380px]:text-[1.8rem] sm:text-[3.2rem] md:text-[3.8rem] lg:text-[4.4rem] leading-[1.12] sm:leading-[1.02] tracking-[-0.02em] max-w-[12em]"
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
          className="mt-2.5 sm:mt-6 max-w-[34rem] text-[0.85rem] sm:text-[1.05rem] md:text-[1.2rem] leading-[1.5] sm:leading-[1.6] text-[#faf6f2]/92"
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
