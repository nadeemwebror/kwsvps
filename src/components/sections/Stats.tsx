"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { STATS } from "@/lib/constants";

/* ── Stats data with curved label text (top + bottom arcs) ── */
const enhancedStats = [
  { ...STATS[0], topText: "YEARS OF", bottomText: "EXCELLENCE" },
  { ...STATS[1], topText: "STUDENT", bottomText: "TEACHER RATIO" },
  { ...STATS[2], topText: "HAPPY", bottomText: "STUDENTS" },
  { ...STATS[3], topText: "SPORTS &", bottomText: "ACTIVITIES" },
  { value: 10, suffix: "+", label: "Clubs", topText: "CLUBS &", bottomText: "SOCIETIES" },
];

/* ── Decorative SVG icon paths ── */
const statIcons: React.FC<{ className?: string }>[] = [
  // Laurel wreath — Years of Excellence
  ({ className }) => (
    <svg viewBox="0 0 40 40" fill="none" className={className} width="36" height="36">
      <path d="M20 6c-2 3-6 5-9 8-2 2-3 5-2 8 1 2 3 4 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
      <path d="M14 27c-1-1-2-3-1-5s3-4 5-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
      <path d="M11 22c0-2 1-4 3-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
      <path d="M20 6c2 3 6 5 9 8 2 2 3 5 2 8-1 2-3 4-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
      <path d="M26 27c1-1 2-3 1-5s-3-4-5-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
      <path d="M29 22c0-2-1-4-3-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
      <circle cx="20" cy="5" r="1.5" fill="currentColor"/>
      <path d="M17 30l3 4 3-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  // Classroom/people — Student-Teacher Ratio
  ({ className }) => (
    <svg viewBox="0 0 40 40" fill="none" className={className} width="36" height="36">
      <circle cx="20" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" fill="none"/>
      <path d="M12 28c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
      <circle cx="10" cy="16" r="2.5" stroke="currentColor" strokeWidth="1.3" fill="none"/>
      <path d="M4 28c0-3.3 2.7-6 6-6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
      <circle cx="30" cy="16" r="2.5" stroke="currentColor" strokeWidth="1.3" fill="none"/>
      <path d="M36 28c0-3.3-2.7-6-6-6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
    </svg>
  ),
  // Graduation cap — Happy Students
  ({ className }) => (
    <svg viewBox="0 0 40 40" fill="none" className={className} width="36" height="36">
      <path d="M20 8L4 16l16 8 16-8L20 8z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" fill="none"/>
      <path d="M10 20v8c0 2 4.5 4 10 4s10-2 10-4v-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
      <line x1="36" y1="16" x2="36" y2="28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="36" cy="29" r="1.2" fill="currentColor"/>
    </svg>
  ),
  // Trophy — Sports & Activities
  ({ className }) => (
    <svg viewBox="0 0 40 40" fill="none" className={className} width="36" height="36">
      <path d="M13 6h14v10c0 3.9-3.1 7-7 7s-7-3.1-7-7V6z" stroke="currentColor" strokeWidth="1.8" fill="none"/>
      <path d="M13 10H8c0 4 2 7 5 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <path d="M27 10h5c0 4-2 7-5 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <line x1="20" y1="23" x2="20" y2="28" stroke="currentColor" strokeWidth="1.8"/>
      <path d="M14 28h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M12 31h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M18 3l2 3 2-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  // Puzzle piece — Clubs & Societies
  ({ className }) => (
    <svg viewBox="0 0 40 40" fill="none" className={className} width="36" height="36">
      <path d="M17 8h6v4a3 3 0 110 6v4h-6v-4a3 3 0 110-6V8z" stroke="currentColor" strokeWidth="1.8" fill="none"/>
      <path d="M23 14h4a3 3 0 110 6h-4" stroke="currentColor" strokeWidth="1.8" fill="none"/>
      <path d="M17 14h-4a3 3 0 100 6h4" stroke="currentColor" strokeWidth="1.8" fill="none"/>
      <path d="M17 28v4a3 3 0 100 0" stroke="currentColor" strokeWidth="1.5" fill="none"/>
      <path d="M23 28v4a3 3 0 110 0" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    </svg>
  ),
];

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

/* ── Badge circle with curved text on TOP + BOTTOM arcs ── */
function StatBadge({
  stat,
  IconComponent,
  index,
}: {
  stat: (typeof enhancedStats)[number];
  IconComponent: React.FC<{ className?: string }>;
  index: number;
}) {
  /* SVG is wider than tall circle to avoid bottom-text clipping */
  const w = 230;
  const h = 250; /* extra 20px at bottom for curved text */
  const cx = w / 2;
  const cy = 115; /* circle center shifted up slightly */
  const outerR = 105;
  const textR = 88;
  const innerR = 68;
  const topPathId = `curve-top-${index}`;
  const bottomPathId = `curve-bottom-${index}`;

  return (
    <div className="relative flex items-center justify-center hover:-translate-y-2 transition-transform duration-300 shrink-0">
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="block">
        {/* Outer circle — maroon */}
        <circle cx={cx} cy={cy} r={outerR} fill="none" stroke="#BF1D26" strokeWidth="2.5" />

        {/* Second decorative circle */}
        <circle cx={cx} cy={cy} r={outerR - 5} fill="none" stroke="#D1D5DB" strokeWidth="2.5" opacity="1" />

        {/* Inner circle — subtle gray */}
        <circle cx={cx} cy={cy} r={innerR} fill="none" stroke="#D1D5DB" strokeWidth="1.5" />

        <defs>
          {/* Top arc — left to right across the top */}
          <path
            id={topPathId}
            d={`M ${cx - textR},${cy} A ${textR},${textR} 0 0,1 ${cx + textR},${cy}`}
            fill="none"
          />
          {/* Bottom arc — left to right through the bottom (sweep=0 so text is upright) */}
          <path
            id={bottomPathId}
            d={`M ${cx - textR},${cy} A ${textR},${textR} 0 0,0 ${cx + textR},${cy}`}
            fill="none"
          />
        </defs>

        {/* Top curved text — dy pushes text inward away from outer ring */}
        <text
          fill="#002856"
          fontSize="15"
          fontWeight="800"
          letterSpacing="3"
          fontFamily="var(--font-josefin), sans-serif"
          dy="12"
        >
          <textPath href={`#${topPathId}`} startOffset="50%" textAnchor="middle">
            {`★  ${stat.topText}  ★`}
          </textPath>
        </text>

        {/* Bottom curved text */}
        <text
          fill="#002856"
          fontSize="15"
          fontWeight="800"
          letterSpacing="3"
          fontFamily="var(--font-josefin), sans-serif"
        >
          <textPath href={`#${bottomPathId}`} startOffset="50%" textAnchor="middle">
            {`★  ${stat.bottomText}  ★`}
          </textPath>
        </text>

        {/* Small decorative dots at 3 and 9 o'clock */}
        <circle cx={cx - textR} cy={cy} r="2.5" fill="#BF1D26" />
        <circle cx={cx + textR} cy={cy} r="2.5" fill="#BF1D26" />
      </svg>

      {/* Center content — icon + number, vertically centered in circle */}
      <div
        className="absolute left-0 right-0 flex flex-col items-center justify-center -translate-y-1/2"
        style={{ top: `${cy + 12}px` }}
      >
        <div className="text-maroon mb-1.5">
          <IconComponent className="text-maroon" />
        </div>
        <div className="font-heading text-[34px] md:text-[38px] font-bold text-maroon tracking-tight leading-none">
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
    <section className="py-14 bg-light-gray">
      <div className="max-w-[1500px] mx-auto px-4 md:px-8 lg:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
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
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 border border-maroon/30 bg-[#faf7f2] flex items-center justify-center text-maroon hover:bg-maroon hover:text-white transition-colors shadow-sm"
              aria-label="Scroll left"
            >
              <ChevronLeft size={20} />
            </button>
          )}

          {/* Right arrow */}
          {canScrollRight && (
            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 border border-maroon/30 bg-[#faf7f2] flex items-center justify-center text-maroon hover:bg-maroon hover:text-white transition-colors shadow-sm"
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
            className="flex gap-2 md:gap-4 lg:gap-6 xl:gap-8 overflow-x-auto scrollbar-hide justify-center"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {enhancedStats.map((stat, index) => {
              const IconComp = statIcons[index] || statIcons[2];
              return (
                <motion.div key={stat.label} variants={itemVariants}>
                  <StatBadge stat={stat} IconComponent={IconComp} index={index} />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
