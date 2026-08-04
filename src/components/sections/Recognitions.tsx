"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import MarkerWord from "@/components/ui/MarkerWord";

/*
 * Replica of the reference "Recognitions — Proof, not just promises." section
 * (khaitan-world-ghaziabad.vercel.app): centered header and four white cards
 * with gold ribbon icons.
 */

const recognitions = [
  {
    title: "Times School Survey",
    body: "#1 in Ghaziabad, Innovators Category (2024 and 2025)",
  },
  {
    title: "Education World India",
    body: "Ranked in the 2025-26 India School Rankings",
  },
  {
    title: "Microsoft Showcase School",
    body: "Recognised for 2025-26",
  },
  {
    title: "Recycling Champion",
    body: "Unit for Nature pledge and sustainability recognition",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function Recognitions() {
  return (
    <section
      className="py-14 bg-[#f2ece2]"
      style={{ fontFamily: "var(--font-instrument), sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div {...fadeUp} className="text-center mb-10">
          <p className="text-[#815b1f] text-[11.5px] font-bold uppercase tracking-[0.18em] mb-4">
            Recognitions
          </p>
          <h2
            className="text-[#221d22] font-extrabold text-[1.85rem] min-[380px]:text-[2.2rem] md:text-[2.9rem] leading-[1.08] tracking-[-0.02em] mb-5"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            Proof, not just{" "}
            <span className="whitespace-nowrap">
              <MarkerWord>promises</MarkerWord>.
            </span>
          </h2>
          <p className="text-[#221d22]/70 text-[1.05rem] md:text-[1.2rem] leading-[1.6] max-w-xl mx-auto">
            Independent surveys and bodies have recognised KWS across
            academics, innovation and sustainability.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {recognitions.map((r, i) => (
            <motion.div
              key={r.title}
              {...fadeUp}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: "easeOut" as const,
              }}
              className="bg-[#faf7f2] border border-[#211921]/12 rounded-[20px] px-5 sm:px-[1.6rem] py-5 sm:py-[1.15rem] text-center"
            >
              <span className="inline-flex w-[52px] h-[52px] rounded-full bg-[#9c712a]/14 items-center justify-center mb-5">
                <Award size={22} className="text-[#815b1f]" />
              </span>
              <h3
                className="text-[#221d22] font-bold text-[1.35rem] leading-snug mb-3"
                style={{ fontFamily: "var(--font-fraunces), serif" }}
              >
                {r.title}
              </h3>
              <p className="text-[#221d22]/70 text-[1rem] leading-[1.6]">
                {r.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
