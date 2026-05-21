"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";

const TABS = ["Parents", "Teachers", "Students"] as const;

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
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const items = testimonialsByTab[activeTab];
  const current = items[index];

  const switchTab = (tab: (typeof TABS)[number]) => {
    setActiveTab(tab);
    setIndex(0);
  };

  const next = useCallback(
    () => setIndex((i) => (i + 1) % items.length),
    [items.length],
  );
  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);

  useEffect(() => {
    if (isPaused || items.length <= 1) return;
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [next, isPaused, items.length]);

  const getInitials = (name: string) =>
    name
      .replace(/^(Ms\.|Mr\.|Mrs\.|Dr\.)\s*/i, "")
      .split(" ")
      .map((w) => w[0])
      .join("")
      .substring(0, 2);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal tracking-tight mb-4">
            Voices of <span className="text-maroon">Trust</span>
          </h2>
          <p className="text-warm-gray text-lg max-w-2xl mx-auto">
            Real voices. Real stories. Hear from the families who have entrusted
            their children&apos;s education to Khaitan World School.
          </p>
        </motion.div>

        {/* Tab pills */}
        <div className="flex justify-center gap-3 mb-14">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => switchTab(tab)}
              className={`px-8 py-3 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${
                activeTab === tab
                  ? "bg-maroon text-white shadow-md"
                  : "border-2 border-maroon text-maroon hover:bg-navy/5"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Single testimonial: photo left, text right */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="flex items-center gap-4">
            {/* Left arrow */}
            <button
              onClick={prev}
              aria-label="Previous"
              className="p-3 rounded-full bg-maroon/10 text-maroon hover:bg-navy hover:text-white transition-colors duration-300 flex-shrink-0"
            >
              <ChevronLeft size={20} />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeTab}-${index}`}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4, ease: "easeOut" as const }}
                className="flex-1 flex flex-col md:flex-row items-center gap-10 px-4 md:px-8"
              >
                {/* Circular photo */}
                <div className="flex-shrink-0">
                  {current.image ? (
                    <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden relative ring-4 ring-maroon/20">
                      <Image
                        src={current.image}
                        alt={current.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-maroon/20 to-maroon/10 flex items-center justify-center ring-4 ring-maroon/20">
                      <span className="font-serif text-4xl font-bold text-maroon">
                        {getInitials(current.name)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Text + name/role */}
                <div className="flex-1 text-center md:text-left">
                  <span className="font-serif text-5xl text-maroon/30 leading-none select-none">
                    &ldquo;
                  </span>
                  <p className="font-cursive text-charcoal text-xl md:text-2xl leading-relaxed -mt-4 mb-6">
                    {current.text}
                  </p>
                  <h4 className="font-serif text-lg font-bold text-charcoal">
                    {current.name}
                  </h4>
                  <p className="text-warm-gray text-sm">{current.role}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Right arrow */}
            <button
              onClick={next}
              aria-label="Next"
              className="p-3 rounded-full bg-maroon/10 text-maroon hover:bg-navy hover:text-white transition-colors duration-300 flex-shrink-0"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === index ? "bg-maroon w-6" : "bg-maroon/20"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
