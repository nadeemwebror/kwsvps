"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { HERO_VIDEO_DESKTOP } from "@/lib/constants";

export default function Hero() {
  
  return (
    <>
      {/* ── Full-width hero video ─────────────────────────── */}
      <section className="relative w-full overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="w-full"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-auto block"
          >
            <source src={HERO_VIDEO_DESKTOP} type="video/mp4" />
          </video>
        </motion.div>
      </section>

      {/* ── Scrolling announcement bar ────────────────────── */}
      <div
        className="w-full py-3 overflow-hidden"
        style={{
          background: "linear-gradient(90deg, #8B1A1A 0%, #1B2A4A 100%)",
        }}
      >
        <div className="flex animate-marquee whitespace-nowrap">
          {/* Duplicate the content for seamless loop */}
          {[0, 1].map((i) => (
            <div key={i} className="flex items-center gap-2 mr-16 shrink-0">
              <span className="text-white text-sm md:text-base">
                📢 Admissions Open 2026-27 | Experience Excellence at Khaitan
                World School — CBSE Affiliated, Ghaziabad&apos;s #1 Innovators |
                Limited Seats Only –{" "}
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
