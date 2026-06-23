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
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 md:px-12 lg:px-20">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" as const }}
          className="text-white font-bold text-5xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight"
        >
          BE MORE. BE BETTER.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6, ease: "easeOut" as const }}
          className="text-white/90 text-sm md:text-base font-bold tracking-[0.3em] uppercase mt-6"
        >
          Nurturing Minds, Shaping Futures
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.5, ease: "easeOut" as const }}
          className="flex flex-wrap justify-center gap-3 mt-10"
        >
          <Link
            href="/about"
            className="bg-maroon text-white text-[13px] font-bold tracking-[0.18em] uppercase px-10 md:px-12 py-4 hover:bg-maroon-dark transition-colors"
          >
            Discover More
          </Link>
          <Link
            href="/admissions"
            className="bg-maroon text-white text-[13px] font-bold tracking-[0.18em] uppercase px-10 md:px-12 py-4 hover:bg-maroon-dark transition-colors"
          >
            Admission
          </Link>
        </motion.div>

        {/* Scroll-down arrow — centered at bottom */}
        {/* Explore more — scroll cue with golden spotlight */}
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-24 md:bottom-28 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
          aria-label="Explore more"
        >
          {/* Soft gray circle */}
          <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full bg-white/15 backdrop-blur-[1px]" />
          <span className="relative text-white text-xs md:text-sm font-semibold tracking-[0.12em]">
            Explore more
          </span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="relative text-white"
          >
            <svg width="18" height="38" viewBox="0 0 18 38" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="9" y1="0" x2="9" y2="30" />
              <polyline points="3 24 9 32 15 24" />
            </svg>
          </motion.span>
        </motion.button>
      </div>
    </section>
  );
}
