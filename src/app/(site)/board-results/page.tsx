"use client";

import { motion } from "framer-motion";
import { ImagePlus } from "lucide-react";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import AdmissionCTA from "@/components/sections/AdmissionCTA";

/* ── Board results by year (placeholder — replace with client-supplied data) ── */
const boardResults = [
  {
    year: "2024–25",
    summary:
      "Our students delivered an outstanding performance in their board examinations, with a 100% pass rate and distinctions across streams.",
    stats: [
      { value: 100, suffix: "%", label: "Pass Rate" },
      { value: 92, suffix: "%", label: "School Topper" },
      { value: 40, suffix: "+", label: "Distinctions" },
    ],
    highlights: [
      "School topper scored 92% aggregate.",
      "Every candidate cleared with first division or higher.",
      "Subject toppers in Mathematics, Science, and English scored above 95.",
    ],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function BoardResultsPage() {
  return (
    <>
      {/* Hero with Title Overlay — image placeholder until a photo is set */}
      <section className="relative w-full h-[85vh] flex items-end">
        <div className="absolute inset-0 bg-charcoal flex flex-col items-center justify-center gap-2 text-white/50">
          <ImagePlus size={40} className="opacity-70" />
          <span className="text-sm font-medium">Image Placeholder</span>
        </div>
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Board Results
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            Results that reflect consistent teaching, focused mentoring, and
            the hard work of our students.
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-light-gray">
        <div className="max-w-5xl mx-auto px-6 space-y-12">
          {boardResults.map((result) => (
            <motion.div
              key={result.year}
              {...fadeUp}
              className="bg-white rounded-2xl shadow-lg p-8 md:p-12"
            >
              <div className="flex items-center gap-4 mb-6">
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-charcoal">
                  Academic Year {result.year}
                </h2>
              </div>
              <p className="text-warm-gray text-lg leading-relaxed mb-10">
                {result.summary}
              </p>

              <div className="grid grid-cols-3 gap-6 mb-10">
                {result.stats.map((stat) => (
                  <AnimatedCounter
                    key={stat.label}
                    value={stat.value}
                    suffix={stat.suffix}
                    label={stat.label}
                  />
                ))}
              </div>

              <div className="space-y-4">
                {result.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="text-warm-gray text-[17px] leading-relaxed pl-5 border-l-[3px] border-gold"
                  >
                    {highlight}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}

          <motion.p {...fadeUp} className="text-center text-warm-gray text-[15px]">
            Detailed year-wise results and toppers&apos; lists will be published
            here as each board cycle concludes.
          </motion.p>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
