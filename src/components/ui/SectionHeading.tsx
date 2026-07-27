"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionHeading({
  subtitle,
  title,
  highlight,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""} mb-10`}
    >
      {subtitle && (
        <span className="inline-block text-gold font-semibold text-sm tracking-[0.2em] uppercase mb-3">
          {subtitle}
        </span>
      )}
      <h2
        className={`font-serif text-4xl md:text-5xl font-bold leading-tight ${
          light ? "text-white" : "text-charcoal"
        }`}
      >
        {title}{" "}
        {highlight && <span className="text-maroon">{highlight}</span>}
      </h2>
      <div
        className={`section-divider mt-4 mb-6 ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
      {description && (
        <p className={`text-lg leading-relaxed ${light ? "text-white/80" : "text-warm-gray"}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
