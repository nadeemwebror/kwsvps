"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { HERO_VIDEO_DESKTOP } from "@/lib/constants";

export default function Hero() {
  return (
    <section id="content" className="relative w-full h-screen overflow-hidden">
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

      {/* Hero content — left-aligned, vertically centered like Brentwood */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-12 lg:px-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" as const }}
          className="text-white/90 text-sm md:text-base font-bold tracking-[0.3em] uppercase mb-2"
        >
          Nurturing Minds, Shaping Futures
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" as const }}
          className="text-white font-bold text-5xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight mb-10"
        >
          BE MORE.
          <br />
          BE BETTER.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5, ease: "easeOut" as const }}
          className="flex flex-wrap gap-3"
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
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="mt-12"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="text-white"
          >
            <svg
              width="48"
              height="78"
              viewBox="0 0 48 78"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <line x1="24" y1="0" x2="24" y2="66" />
              <polyline points="12 56 24 68 36 56" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
