"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Layers, Rocket, HeartHandshake } from "lucide-react";
import MarkerWord from "@/components/ui/MarkerWord";

/*
 * Replica of the reference "Our approach" section
 * (khaitan-world-ghaziabad.vercel.app). Fraunces headings, Instrument Sans
 * body, cream background #f2ece2 — all lifted from the reference CSS.
 */

const features = [
  {
    icon: Layers,
    title: "The six pillars of excellence",
    body: "Academic excellence, citizen leaders, creative expression, sports & physical education, technology and innovation, and social-emotional well-being.",
  },
  {
    icon: Rocket,
    title: "Future-ready, technology-rich learning",
    body: "A curriculum designed to solve real-world problems with technology, one of a kind in Ghaziabad.",
  },
  {
    icon: HeartHandshake,
    title: "One close-knit family",
    body: "वसुधैव कुटुम्बकम्. Parents, teachers and students as valued, equal partners in every child's growth.",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function OurApproach() {
  return (
    <section
      className="py-14 bg-[#f2ece2]"
      style={{ fontFamily: "var(--font-instrument), sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Campus image — reference uses /img/our-spaces.jpg (aerial render) */}
          <motion.div
            {...fadeUp}
            className="relative w-full aspect-[5/4] rounded-[32px] overflow-hidden"
          >
            <Image
              src="/our-purspose.jpg"
              alt="An aerial view of the Khaitan World School campus on NH-58, Ghaziabad, with sports fields and landscaped grounds"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Copy */}
          <div>
            <motion.p
              {...fadeUp}
              className="text-[#815b1f] text-[11.5px] font-bold uppercase tracking-[0.18em] mb-4"
            >
              Our approach
            </motion.p>
            <motion.h2
              {...fadeUp}
              className="text-[#221d22] font-extrabold text-[1.85rem] min-[380px]:text-[2.2rem] md:text-[2.9rem] leading-[1.08] tracking-[-0.02em] mb-5"
              style={{ fontFamily: "var(--font-fraunces), serif" }}
            >
              Play, inquiry and{" "}
              <span className="whitespace-nowrap">
                <MarkerWord>purpose</MarkerWord>.
              </span>
            </motion.h2>
            <motion.p
              {...fadeUp}
              className="text-[#221d22]/70 text-[1.05rem] md:text-[1.2rem] leading-[1.6] mb-9"
            >
              We provide authentic, unique and innovative learning experiences
              that promote each child&apos;s academic, physical, creative and
              social-emotional development, and make them future ready.
            </motion.p>

            <div className="space-y-7">
              {features.map((f) => (
                <motion.div key={f.title} {...fadeUp} className="flex gap-4">
                  <span className="shrink-0 w-[52px] h-[52px] rounded-full bg-[#bf1c23]/14 flex items-center justify-center">
                    <f.icon size={22} className="text-[#8f151a]" />
                  </span>
                  <div>
                    <h3
                      className="text-[#221d22] font-bold text-[1.4rem] leading-snug mb-1"
                      style={{ fontFamily: "var(--font-fraunces), serif" }}
                    >
                      {f.title}
                    </h3>
                    <p className="text-[#221d22]/70 text-[1rem] leading-[1.6]">
                      {f.body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
