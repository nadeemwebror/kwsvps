"use client";

import { motion } from "framer-motion";
import { Landmark, Users, Award, GraduationCap } from "lucide-react";
import MarkerWord from "@/components/ui/MarkerWord";

/*
 * Replica of the reference "Why families choose KWS — A legacy you can trust."
 * section (khaitan-world-ghaziabad.vercel.app): cream background, left-aligned
 * header, four stat cards with tinted icon circles and Fraunces stat values.
 */

const stats = [
  {
    icon: Landmark,
    tint: "red",
    value: "50 yrs",
    label: "of the Khaitan education legacy",
  },
  {
    icon: Users,
    tint: "red",
    value: "22,000+",
    label: "children across Khaitan schools in India",
  },
  {
    icon: Award,
    tint: "red",
    value: "#1",
    label: "in Ghaziabad, Times Survey Innovators",
  },
  {
    icon: GraduationCap,
    tint: "gold",
    value: "Nursery to X",
    label: "one continuous CBSE journey",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function WhyFamiliesChooseKws() {
  return (
    <section
      className="py-14 bg-[#faf7f2]"
      style={{ fontFamily: "var(--font-instrument), sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div {...fadeUp} className="mb-8">
          <p className="text-[#815b1f] text-[11.5px] font-bold uppercase tracking-[0.18em] mb-4">
            Why families choose KWS
          </p>
          <h2
            className="text-[#221d22] font-extrabold text-[1.85rem] min-[380px]:text-[2.2rem] md:text-[2.9rem] leading-[1.08] tracking-[-0.02em] mb-5"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            A legacy you can{" "}
            <span className="whitespace-nowrap">
              <MarkerWord>trust</MarkerWord>.
            </span>
          </h2>
          <p className="text-[#221d22]/70 text-[1.05rem] md:text-[1.2rem] leading-[1.6] max-w-[34rem]">
            The Khaitan family has been shouldering education with pride for
            half a century, and KWS brings that experience home to Ghaziabad.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((s, i) => (
            <motion.div
              key={s.value}
              {...fadeUp}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: "easeOut" as const,
              }}
              className="bg-[#faf7f2] border border-[#211921]/12 rounded-[20px] px-5 sm:px-[1.6rem] py-5 sm:py-[1.15rem]"
            >
              <span
                className={`inline-flex w-[52px] h-[52px] rounded-full items-center justify-center mb-8 ${
                  s.tint === "red" ? "bg-[#bf1c23]/14" : "bg-[#9c712a]/14"
                }`}
              >
                <s.icon
                  size={22}
                  className={
                    s.tint === "red" ? "text-[#8f151a]" : "text-[#815b1f]"
                  }
                />
              </span>
              <div
                className="text-[#8f151a] font-extrabold text-[2.2rem] leading-none mb-3"
                style={{ fontFamily: "var(--font-fraunces), serif" }}
              >
                {s.value}
              </div>
              <p className="text-[#221d22]/70 text-[1rem] leading-[1.6]">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
