"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

export interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  label?: string;
  duration?: number;
  /** Extra classes for the number text — defaults to "text-maroon" */
  numberClassName?: string;
  /** Extra classes for the label text — defaults to "text-warm-gray" */
  labelClassName?: string;
}

export default function AnimatedCounter({
  value,
  suffix = "",
  label,
  duration = 2,
  numberClassName = "text-maroon",
  labelClassName = "text-warm-gray",
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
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
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="text-center"
    >
      <div className={`font-serif text-5xl md:text-6xl font-bold ${numberClassName}`}>
        {count}
        {suffix}
      </div>
      {label && (
        <p className={`mt-2 text-sm tracking-wide uppercase ${labelClassName}`}>
          {label}
        </p>
      )}
    </motion.div>
  );
}
