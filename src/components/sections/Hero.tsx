"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { HERO_VIDEO_DESKTOP } from "@/lib/constants";

export default function Hero() {
  return (
    <>
      {/* ── Full-width hero video with overlay content ── */}
      <section className="relative w-full h-screen overflow-hidden">
        {/* Video background */}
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

        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/30" />

        {/* Hero content — left-aligned, vertically centered */}
        <div className="relative z-10 h-full flex flex-col justify-center max-w-7xl mx-auto px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" as const }}
            className="text-white/90 text-sm md:text-base font-bold tracking-[0.25em] uppercase mb-4"
          >
            Nurturing Minds, Shaping Futures
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight mb-10 max-w-3xl"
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
              className="bg-maroon text-white text-xs font-bold tracking-[0.2em] uppercase px-8 md:px-10 py-4 hover:bg-maroon-dark transition-colors"
            >
              Discover More
            </Link>
            <Link
              href="/admissions"
              className="bg-maroon text-white text-xs font-bold tracking-[0.2em] uppercase px-8 md:px-10 py-4 hover:bg-maroon-dark transition-colors"
            >
              Admission
            </Link>
          </motion.div>

          {/* Scroll-down arrow */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="mt-12"
          >
            <motion.a
              href="#content"
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="inline-block text-white/80 hover:text-white transition-colors"
              aria-label="Scroll down"
            >
              <svg
                width="28"
                height="46"
                viewBox="0 0 28 46"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <line x1="14" y1="0" x2="14" y2="38" />
                <polyline points="6 30 14 38 22 30" />
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* ── Scrolling announcement bar ── */}
      <div
        id="content"
        className="w-full py-3 overflow-hidden"
        style={{
          background: "linear-gradient(90deg, #C92429 0%, #1B2A4A 100%)",
        }}
      >
        <div className="flex animate-marquee whitespace-nowrap">
          {[0, 1].map((i) => (
            <div key={i} className="flex items-center gap-2 mr-16 shrink-0">
              <span className="text-white text-sm md:text-base">
                Admissions Open 2026-27 | Limited Seats Only &ndash;{" "}
              </span>
              <Link
                href="/admissions"
                className="text-gold font-semibold text-sm md:text-base hover:text-white transition-colors underline underline-offset-2"
              >
                Register Now
              </Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
