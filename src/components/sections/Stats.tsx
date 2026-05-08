"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Building2, Users, GraduationCap, Trophy, Puzzle } from "lucide-react";
import { STATS } from "@/lib/constants";

// Enhanced STATS with 5th item
const enhancedStats = [
  ...STATS,
  { value: 20, suffix: "+", label: "Clubs" },
];

const iconMap = [Building2, Users, GraduationCap, Trophy, Puzzle];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = (index: number) => ({
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: index % 2 === 0 ? -12 : 12,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
});

/* ── Inline animated counter (inherits parent text colour) ── */
function InlineCounter({
  value,
  suffix = "",
  duration = 2,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = value;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Strengths at a <span className="text-maroon italic">Glance</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-maroon to-gold mx-auto" />
        </motion.div>

        {/* Staggered Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8 items-center lg:px-4"
        >
          {enhancedStats.map((stat, index) => {
            const Icon = iconMap[index] || GraduationCap;
            const isMaroon = index % 2 === 0;

            return (
              <motion.div
                key={stat.label}
                variants={itemVariants(index)}
                className={`${
                  isMaroon ? "bg-maroon" : "bg-navy"
                } text-white rounded-2xl p-6 md:p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1`}
              >
                {/* Icon */}
                <div className="flex justify-center mb-5">
                  <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center">
                    <Icon size={28} strokeWidth={1.5} />
                  </div>
                </div>

                {/* Number */}
                <div className="font-serif text-4xl md:text-5xl font-bold italic mb-3 tracking-tight">
                  <InlineCounter value={stat.value} suffix={stat.suffix} />
                </div>

                {/* Label */}
                <p className="text-sm md:text-base font-medium text-white/85 leading-snug">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
