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
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="text-white"
          >
            <svg
              width="54"
              height="90"
              viewBox="0 0 54 90"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
            >
              <line x1="27" y1="0" x2="27" y2="76" />
              <polyline points="13 64 27 78 41 64" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
