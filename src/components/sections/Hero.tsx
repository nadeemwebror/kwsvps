"use client";

import { motion } from "framer-motion";
import { HERO_VIDEO_DESKTOP } from "@/lib/constants";

export default function Hero() {
  return (
    <section id="content" className="relative w-full h-[calc(100vh-88px)] overflow-hidden">
      {/* Video background — fully immersive */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="absolute inset-0"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src={HERO_VIDEO_DESKTOP} type="video/mp4" />
        </video>
      </motion.div>

      {/* Subtle white-to-dark gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0.15) 30%, rgba(0,0,0,0.5) 100%)",
        }}
      />

      {/* Hero content — centered like the reference */}
      <div className="relative z-10 h-full flex flex-col items-center text-center px-6 md:px-12 lg:px-20 pt-[88px] pb-8">
        {/* Main block — vertically centered in the remaining space */}
        <div className="flex-1 flex flex-col items-center justify-center min-h-0">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" as const }}
            className="text-white font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-[0.95] tracking-tight"
          >
            <span className="text-maroon [-webkit-text-stroke:1px_white] md:[-webkit-text-stroke:1.5px_white] [paint-order:stroke_fill]">Ghaziabad's</span> First{" "}
            <span className="text-maroon [-webkit-text-stroke:1px_white] md:[-webkit-text-stroke:1.5px_white] [paint-order:stroke_fill]">Boutique</span> School
          </motion.h1>

          {/* <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6, ease: "easeOut" as const }}
            className="text-white/90 text-[10px] sm:text-xs md:text-sm font-bold tracking-[0.2em] sm:tracking-[0.25em] uppercase mt-3 sm:mt-4"
          >
            Nurturing Minds, Shaping Futures
          </motion.p> */}

          {/* Mission statement — lighter grey opaque block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.5, ease: "easeOut" as const }}
            className="mt-5 sm:mt-8 max-w-4xl rounded-sm bg-neutral-600/70 px-5 sm:px-8 py-4 sm:py-6 shadow-lg"
          >
            <p className="text-white text-[11px] sm:text-sm md:text-[15px] leading-relaxed">
              We are committed to provide quality learning experiences in a
              caring, inspiring and creative environment. We aspire to enable all
              learners to recognize and achieve their greatest potential and
              empower them with the knowledge, skills and attitude they need to
              become active, responsible and engaged citizens.
            </p>
          </motion.div>

          {/* Credential badges — pill row above the explore CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.5, ease: "easeOut" as const }}
            className="mt-5 sm:mt-7 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          >
            {[
              "CBSE affiliated",
              "Nursery to Class X",
              "Times School Survey #1, Innovators",
              "Education World India ranked",
            ].map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-white/50 bg-black/20 backdrop-blur-[1px] px-4 sm:px-5 py-1.5 sm:py-2 text-white text-[11px] sm:text-sm md:text-base font-medium whitespace-nowrap"
              >
                {badge}
              </span>
            ))}
          </motion.div>

          {/* Explore more — sits just below the mission block */}
          <motion.button
            type="button"
            onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="relative shrink-0 mt-[46px] sm:mt-[42px] flex flex-col items-center gap-1 cursor-pointer"
            aria-label="Explore more"
          >
            {/* Dark gray circle — scales with the viewport */}
            <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[clamp(4.5rem,7vw,6rem)] h-[clamp(4.5rem,7vw,6rem)] rounded-full bg-[rgba(45,45,45,0.5)] backdrop-blur-[1px] m-0" />
            <span className="relative text-white text-[9px] md:text-[11px] font-semibold tracking-[0.08em] px-2">
              Explore more
            </span>
            <motion.span
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="relative text-white"
            >
              <svg width="14" height="26" viewBox="0 0 16 32" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="8" y1="0" x2="8" y2="24" />
                <polyline points="2 19 8 26 14 19" />
              </svg>
            </motion.span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
