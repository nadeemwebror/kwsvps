"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { HERO_VIDEO_DESKTOP } from "@/lib/constants";

export default function Hero() {
  return (
    <section id="content" className="relative w-full h-[calc(100vh-128px)] overflow-hidden">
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
      <div className="relative z-10 h-full flex flex-col items-center text-center px-6 md:px-12 lg:px-20 py-8">
        {/* Main block — vertically centered in the remaining space */}
        <div className="flex-1 flex flex-col items-center justify-center min-h-0">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" as const }}
            className="text-white font-bold text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight"
          >
            BE MORE. BE BETTER.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6, ease: "easeOut" as const }}
            className="text-white/90 text-xs sm:text-sm md:text-base font-bold tracking-[0.25em] sm:tracking-[0.3em] uppercase mt-4 sm:mt-6"
          >
            Nurturing Minds, Shaping Futures
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.5, ease: "easeOut" as const }}
            className="flex flex-wrap justify-center gap-3 mt-6 sm:mt-10"
          >
            <Link
              href="/about"
              className="bg-maroon text-white text-xs sm:text-[13px] font-bold tracking-[0.18em] uppercase px-8 sm:px-10 md:px-12 py-3.5 sm:py-4 hover:bg-maroon-dark transition-colors"
            >
              Discover More
            </Link>
            <Link
              href="/admissions"
              className="bg-maroon text-white text-xs sm:text-[13px] font-bold tracking-[0.18em] uppercase px-8 sm:px-10 md:px-12 py-3.5 sm:py-4 hover:bg-maroon-dark transition-colors"
            >
              Admission
            </Link>
          </motion.div>
        </div>

        {/* Explore more — in normal flow at the bottom (never overlaps) */}
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="relative shrink-0 mt-4 mb-6 sm:mb-10 flex flex-col items-center gap-1.5 cursor-pointer"
          aria-label="Explore more"
        >
          {/* Dark gray circle — scales with the viewport */}
          <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[clamp(6.5rem,11vw,9.5rem)] h-[clamp(6.5rem,11vw,9.5rem)] rounded-full bg-[rgba(45,45,45,0.5)] backdrop-blur-[1px]" />
          <span className="relative text-white text-xs md:text-sm font-semibold tracking-[0.12em]">
            Explore more
          </span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="relative text-white"
          >
            <svg width="16" height="32" viewBox="0 0 16 32" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="8" y1="0" x2="8" y2="24" />
              <polyline points="2 19 8 26 14 19" />
            </svg>
          </motion.span>
        </motion.button>
      </div>
    </section>
  );
}
