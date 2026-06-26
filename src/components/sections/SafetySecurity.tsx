"use client";

import { motion } from "framer-motion";
import { Play, ShieldCheck } from "lucide-react";

export default function SafetySecurity() {
  return (
    <section className="py-24 bg-light-gray">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-12"
        >
          {/* Heading */}
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal tracking-tight mb-6">
            Safety and <span className="text-maroon">Security</span>
          </h2>

          <p className="text-lg leading-relaxed text-warm-gray max-w-3xl mx-auto">
            At Khaitan World School, the safety and security of our students is our highest priority.
            Our state-of-the-art campus features 24/7 CCTV surveillance, secure access-controlled
            entry points, trained security personnel, and comprehensive emergency protocols.
          </p>
        </motion.div>

        {/* Video placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" as const }}
          className="relative rounded-2xl overflow-hidden bg-maroon/5 aspect-video flex items-center justify-center shadow-lg"
        >
          {/* Placeholder background */}
          <div className="absolute inset-0 bg-gradient-to-br from-maroon/10 to-maroon/10" />

          {/* Play button overlay */}
          <div className="relative z-10 flex flex-col items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-maroon/90 flex items-center justify-center shadow-xl">
              <Play size={32} className="text-white ml-1" />
            </div>
            <div className="flex items-center gap-2 text-charcoal">
              <ShieldCheck size={20} className="text-maroon" />
              <p className="font-heading text-lg font-semibold">Safety & Security Video</p>
            </div>
            <p className="text-warm-gray text-sm">Video coming soon</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
