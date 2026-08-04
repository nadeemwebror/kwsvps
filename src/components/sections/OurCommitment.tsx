"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Users,
  Palette,
  PersonStanding,
  Rocket,
  Brain,
} from "lucide-react";
import MarkerWord from "@/components/ui/MarkerWord";

/*
 * Replica of the reference "Our commitment — Six pillars of excellence."
 * section (khaitan-world-ghaziabad.vercel.app). Icon circles alternate the
 * red and gold tints, exactly like the reference cards.
 */

const pillars = [
  {
    icon: GraduationCap,
    title: "Academic Excellence",
    body: "Critical thinking, creative problem-solving and adaptability through project-based learning.",
  },
  {
    icon: Users,
    title: "Citizen Leaders",
    body: "Leadership, social responsibility and civic engagement, led with integrity and empathy.",
  },
  {
    icon: Palette,
    title: "Creative Expression",
    body: "Confidence, emotional intelligence and an innovative mindset through the arts.",
  },
  {
    icon: PersonStanding,
    title: "Sports & Physical Education",
    body: "Healthy habits, fitness and a lifelong commitment to wellbeing.",
  },
  {
    icon: Rocket,
    title: "Technology & Innovation",
    body: "Technology-rich experiences that prepare students for the fourth industrial revolution.",
  },
  {
    icon: Brain,
    title: "Social Emotional Well-being",
    body: "The tools to manage stress, express emotions positively and meet challenges with confidence.",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function OurCommitment() {
  return (
    <section
      className="py-14 bg-[#f2ece2]"
      style={{ fontFamily: "var(--font-instrument), sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div {...fadeUp} className="text-center mb-10">
          <p className="text-[#815b1f] text-[11.5px] font-bold uppercase tracking-[0.18em] mb-4">
            Our commitment
          </p>
          <h2
            className="text-[#221d22] font-extrabold text-[1.85rem] min-[380px]:text-[2.2rem] md:text-[2.9rem] leading-[1.08] tracking-[-0.02em] mb-5"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            Six pillars of{" "}
            <span className="whitespace-nowrap">
              <MarkerWord>excellence</MarkerWord>.
            </span>
          </h2>
          <p className="text-[#221d22]/70 text-[1.05rem] md:text-[1.2rem] leading-[1.6] max-w-xl mx-auto">
            Every part of KWS, the building, the teachers and the curriculum,
            is built to help each child become a better human being.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              {...fadeUp}
              transition={{
                duration: 0.6,
                delay: (i % 3) * 0.08,
                ease: "easeOut" as const,
              }}
              className="bg-[#faf7f2] border border-[#211921]/12 rounded-[20px] px-5 sm:px-[1.6rem] py-5 sm:py-[1.15rem]"
            >
              <span
                className={`inline-flex w-[52px] h-[52px] rounded-full items-center justify-center ${
                  i % 2 === 0 ? "bg-[#bf1c23]/14" : "bg-[#9c712a]/14"
                }`}
              >
                <p.icon
                  size={22}
                  className={i % 2 === 0 ? "text-[#8f151a]" : "text-[#815b1f]"}
                />
              </span>
              <h3
                className="text-[#221d22] font-bold text-[1.4rem] mt-4"
                style={{ fontFamily: "var(--font-fraunces), serif" }}
              >
                {p.title}
              </h3>
              <p className="text-[#221d22]/70 text-[0.94rem] leading-[1.65] mt-2">
                {p.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
