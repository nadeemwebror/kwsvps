"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { Building2, Users, GraduationCap, Trophy, Puzzle, ChevronLeft, ChevronRight } from "lucide-react";
import { STATS } from "@/lib/constants";

/* ── Stats data with curved label text ── */
const enhancedStats = [
  { ...STATS[0], curvedText: "YEARS OF EXCELLENCE" },
  { ...STATS[1], curvedText: "STUDENT TEACHER RATIO" },
  { ...STATS[2], curvedText: "HAPPY STUDENTS" },
  { ...STATS[3], curvedText: "SPORTS & ACTIVITIES" },
  { value: 20, suffix: "+", label: "Clubs", curvedText: "CLUBS & SOCIETIES" },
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

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

/* ── Animated counter ── */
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

/* ── Badge circle with curved text on TOP half ── */
function StatBadge({
  stat,
  icon: Icon,
  index,
}: {
  stat: (typeof enhancedStats)[number];
  icon: typeof Building2;
  index: number;
}) {
  const size = 190;
  const center = size / 2;
  const outerR = 88;
  const textR = 72;
  const innerR = 60;
  const pathId = `curve-top-${index}`;

  return (
    <div className="relative flex items-center justify-center hover:-translate-y-1 transition-transform duration-300 shrink-0">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="block">
        {/* Outer circle — red/maroon */}
        <circle
          cx={center}
          cy={center}
          r={outerR}
          fill="none"
          stroke="#C92429"
          strokeWidth="2.5"
        />

        {/* Inner circle — gray */}
        <circle
          cx={center}
          cy={center}
          r={innerR}
          fill="none"
          stroke="#D1D5DB"
          strokeWidth="1.5"
        />

        {/* Top-arc path for curved text — goes from left to right across the top */}
        <defs>
          <path
            id={pathId}
            d={`M ${center - textR},${center} A ${textR},${textR} 0 0,1 ${center + textR},${center}`}
            fill="none"
          />
        </defs>

        {/* Curved label on top arc */}
        <text
          fill="#C92429"
          fontSize="10.5"
          fontWeight="600"
          letterSpacing="3"
          fontFamily="var(--font-josefin), sans-serif"
        >
          <textPath
            href={`#${pathId}`}
            startOffset="50%"
            textAnchor="middle"
          >
            {`•  ${stat.curvedText}  •`}
          </textPath>
        </text>
      </svg>

      {/* Center content — icon + number */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pt-3">
        <Icon size={24} strokeWidth={1.3} className="text-maroon mb-1" />
        <div className="font-heading text-[28px] md:text-[30px] font-bold text-navy tracking-tight leading-none">
          <InlineCounter value={stat.value} suffix={stat.suffix} />
        </div>
      </div>
    </div>
  );
}

export default function Stats() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  }, []);

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "left" ? -240 : 240, behavior: "smooth" });
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1400px] mx-auto px-12 md:px-20 lg:px-24">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal tracking-tight">
            Strengths at a <span className="text-maroon">Glance</span>
          </h2>
        </motion.div>

        {/* Stats Row with scroll arrows */}
        <div className="relative">
          {/* Left arrow */}
          {canScrollLeft && (
            <button
              onClick={() => scroll("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 border border-maroon/30 bg-white flex items-center justify-center text-maroon hover:bg-maroon hover:text-white transition-colors shadow-sm"
              aria-label="Scroll left"
            >
              <ChevronLeft size={20} />
            </button>
          )}

          {/* Right arrow */}
          {canScrollRight && (
            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 border border-maroon/30 bg-white flex items-center justify-center text-maroon hover:bg-maroon hover:text-white transition-colors shadow-sm"
              aria-label="Scroll right"
            >
              <ChevronRight size={20} />
            </button>
          )}

          {/* Scrollable row */}
          <motion.div
            ref={scrollRef}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="flex gap-6 lg:gap-8 xl:gap-12 overflow-x-auto scrollbar-hide px-16 md:px-20 lg:px-10 justify-start lg:justify-center"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {enhancedStats.map((stat, index) => {
              const Icon = iconMap[index] || GraduationCap;
              return (
                <motion.div key={stat.label} variants={itemVariants}>
                  <StatBadge stat={stat} icon={Icon} index={index} />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
