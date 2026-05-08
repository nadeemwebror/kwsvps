"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";

const TABS = ["Parents", "Teachers", "Students"] as const;

/* ── testimonial data by tab ─────────────────────────────── */
const testimonialsByTab: Record<
  (typeof TABS)[number],
  { name: string; role: string; text: string; image: string }[]
> = {
  Parents: TESTIMONIALS,
  Teachers: [
    {
      name: "Ms. Rekha Sharma",
      role: "Senior Faculty, Mathematics",
      text: "Teaching at Khaitan World School has been the most fulfilling chapter of my career. The school empowers us with resources, autonomy, and continuous professional development — allowing us to bring out the best in every child.",
      image: "",
    },
    {
      name: "Mr. Ankit Verma",
      role: "Head of Sports Department",
      text: "The emphasis on holistic development here is genuine, not just a tagline. I have the freedom to design programs that build character through sport, and the leadership truly values what we bring to the table.",
      image: "",
    },
    {
      name: "Ms. Priya Singh",
      role: "Primary Wing Coordinator",
      text: "Every day at KWS, I see the magic of child-centered learning in action. The school encourages innovation, values each teacher's expertise, and creates a community where both educators and students thrive together.",
      image: "",
    },
  ],
  Students: [
    {
      name: "Aryan Gupta",
      role: "Grade 12, Science Stream",
      text: "KWS didn't just prepare me for board exams — it taught me how to think, question, and lead. The robotics lab, debate society, and incredible mentors shaped who I am today. I'll carry this experience forever.",
      image: "",
    },
    {
      name: "Meera Kapoor",
      role: "Grade 10, Humanities Stream",
      text: "From performing in annual day to presenting at Model UN, every opportunity here pushed me to grow. The teachers genuinely care about our dreams and work tirelessly to help us achieve them.",
      image: "",
    },
    {
      name: "Rohan Mehta",
      role: "Grade 11, Commerce Stream",
      text: "The entrepreneurship club and leadership workshops at KWS opened my mind to possibilities I never imagined. This school doesn't just teach subjects — it prepares you for life with confidence and purpose.",
      image: "",
    },
  ],
};

export default function Testimonials() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>("Parents");
  const [page, setPage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const items = testimonialsByTab[activeTab];
  const perPage = 3;
  const totalPages = Math.ceil(items.length / perPage);
  const visible = items.slice(page * perPage, page * perPage + perPage);

  const switchTab = (tab: (typeof TABS)[number]) => {
    setActiveTab(tab);
    setPage(0);
  };

  const next = useCallback(
    () => setPage((p) => (p + 1) % totalPages),
    [totalPages],
  );
  const prev = () => setPage((p) => (p - 1 + totalPages) % totalPages);

  useEffect(() => {
    if (isPaused || totalPages <= 1) return;
    const id = setInterval(next, 7000);
    return () => clearInterval(id);
  }, [next, isPaused, totalPages]);

  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #8B1A1A 0%, #5a1010 40%, #1B2A4A 100%)",
      }}
    >
      {/* Subtle decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/3" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* ── Heading ──────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white italic mb-4">
            Voices of Trust
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Real voices. Real stories. Hear from the families who have entrusted
            their children&apos;s education to Khaitan World School.
          </p>
        </motion.div>

        {/* ── Tab pills ───────────────────────────────── */}
        <div className="flex justify-center gap-3 mb-14">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => switchTab(tab)}
              className={`px-8 py-3 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${
                activeTab === tab
                  ? "bg-white text-maroon shadow-lg"
                  : "border-2 border-white/40 text-white hover:border-white/70"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* ── Testimonial cards grid ─────────────────── */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Left arrow */}
          {totalPages > 1 && (
            <button
              onClick={prev}
              aria-label="Previous"
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 z-20 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors text-white"
            >
              <ChevronLeft size={20} />
            </button>
          )}

          {/* Right arrow */}
          {totalPages > 1 && (
            <button
              onClick={next}
              aria-label="Next"
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 z-20 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors text-white"
            >
              <ChevronRight size={20} />
            </button>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTab}-${page}`}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="grid md:grid-cols-3 gap-8 md:gap-10 px-6 md:px-8"
            >
              {visible.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="flex flex-col"
                >
                  {/* Quote mark */}
                  <span className="font-serif text-5xl text-gold/60 leading-none mb-4 select-none">
                    &ldquo;
                  </span>

                  {/* Testimonial text */}
                  <p className="text-white/85 leading-relaxed text-[15px] flex-1 mb-8">
                    {t.text}
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4 mt-auto">
                    {t.image ? (
                      <div className="w-14 h-14 rounded-full overflow-hidden relative ring-2 ring-white/20 ring-offset-2 ring-offset-transparent shrink-0">
                        <Image
                          src={t.image}
                          alt={t.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-14 h-14 rounded-full bg-white/15 flex items-center justify-center ring-2 ring-white/20 ring-offset-2 ring-offset-transparent shrink-0">
                        <span className="text-white font-serif text-lg font-bold">
                          {t.name
                            .replace(/^(Ms\.|Mr\.|Mrs\.|Dr\.)\s*/i, "")
                            .split(" ")
                            .map((w) => w[0])
                            .join("")
                            .substring(0, 2)}
                        </span>
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-white text-sm">
                        {t.name}
                      </p>
                      <p className="text-white/50 text-xs">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
