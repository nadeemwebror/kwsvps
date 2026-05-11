"use client";

import { motion } from "framer-motion";
import { HERO_VIDEO_DESKTOP } from "@/lib/constants";

export default function CampusTour() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-maroon italic">
            Infra &ndash; The Third Teacher
          </h2>
        </motion.div>

        {/* Full-width video */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="rounded-2xl overflow-hidden shadow-lg"
        >
          <video
            src={HERO_VIDEO_DESKTOP}
            autoPlay
            muted
            loop
            playsInline
            className="w-full aspect-video object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
