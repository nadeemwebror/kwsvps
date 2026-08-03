"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { HERO_VIDEO_DESKTOP } from "@/lib/constants";
import VideoSoundToggle from "@/components/ui/VideoSoundToggle";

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
  const videoRef = useRef<HTMLVideoElement | null>(null);

  return (
    <section
      id="content"
      className="relative w-full h-[calc(100vh-88px)] min-h-[600px] overflow-hidden bg-[#221d22]"
      style={{ fontFamily: "var(--font-instrument), sans-serif" }}
    >
      {/* Video background */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="absolute inset-0"
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src={HERO_VIDEO_DESKTOP} type="video/mp4" />
        </video>
      </motion.div>

      {/* Lifted clear of the WhatsApp button that floats bottom-right on
          small screens; the desktop side rails sit vertically centred. */}
      <VideoSoundToggle
        videoRef={videoRef}
        label="hero film"
        className="absolute bottom-24 right-4 lg:bottom-8 lg:right-8"
      />

      {/* Light scrim — darkest at the bottom-left where the copy sits, so the
          headline and buttons stay legible over any frame of the video */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-tr from-black/35 via-black/12 to-black/0"
      />

      {/* Content — left-aligned, nudged up toward center with slight left padding */}
      <div className="relative z-10 h-full max-w-7xl mx-auto pl-14 pr-6 md:pl-20 flex flex-col justify-end pb-20 md:pb-24">
        <motion.h1
          {...fadeUp(0.35)}
          className="text-[#faf7f2] font-extrabold text-[2.6rem] sm:text-[3.2rem] md:text-[3.8rem] lg:text-[4.4rem] leading-[1.02] tracking-[-0.02em] max-w-[12em]"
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
          className="mt-6 max-w-[34rem] text-[1.05rem] md:text-[1.2rem] leading-[1.6] text-[#faf6f2]/92"
        >
          At Khaitan World School we follow a flexible,
          dynamic and outcome-driven approach, so every child learns with joy
          and grows into a whole, future-ready human being.
        </motion.p>

        {/* Credential chips */}
        <motion.ul {...fadeUp(0.65)} className="mt-8 flex flex-wrap gap-2">
          {CHIPS.map((chip) => (
            <li
              key={chip}
              className="rounded-full border border-white/25 bg-maroon px-[11px] py-[5px] text-[0.8rem] font-semibold leading-[1.5] text-[#faf7f2]"
            >
              {chip}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
