"use client";

import { motion } from "framer-motion";
import MarkerWord from "@/components/ui/MarkerWord";

/*
 * Based on the reference "In their words — The people behind the school."
 * section (khaitan-world-ghaziabad.vercel.app): quote cards with red star
 * rows and initials avatars, the centre card highlighted in cream. Widened
 * to a full-width five-card row.
 */

const quotes = [
  {
    quote:
      "“The purpose of education is not only a successful career. Education is about becoming a more wholesome person: being empathetic, being kind, being a good human being, and being emotionally resilient.”",
    initials: "AK",
    name: "Anirudh Khaitan",
    role: "Chairman and Founder",
  },
  {
    quote:
      "“For our children to adapt to a fast-changing world, knowledge alone is not going to be enough. Skills and attitudes, where unlearning and relearning are a regular feature, will play the key role. As an educator, school leader and mother, I remain convinced that the true measure of education is not simply how well children perform while they are in school, but who they become because of it.”",
    initials: "MK",
    name: "Mamta Kapoor",
    role: "Executive Director",
  },
  {
    // TODO: replace with Anshu Sharma's own words
    quote:
      "“Every child who walks through our gates carries dreams and endless possibilities, and it’s our privilege to help them grow. Together as a community , we are preparing them to face the future with courage, kindness, and an open mind.”",
    initials: "AS",
    name: "Anshu Sharma",
    role: "Principal",
  },
  {
    // TODO: sample copy — replace with a real founder parent's words
    quote:
      "“We joined in the very first session, and what stayed with us is how quickly it stopped feeling like a new school. The teachers knew our child as a person before they knew her as a student.”",
    initials: "FP",
    name: "A Founder Parent",
    role: "Parent, founding batch",
  },
  {
    // TODO: sample copy — replace with a real founder teacher's words
    quote:
      "“Being a founder member of Khaitan World School has been truly rewarding. This is more than a workplace, it is a place that believes in you, often even before you believe in yourself. It helps you discover your potential and gives you the freedom to learn, lead, and grow. The journey transforms you not just as an educator, but as a person.”",
    initials: "FT",
    name: "Rashmi Tyagi",
    role: "A Founder Teacher",
  },
];

/** The centre card of the row carries the cream highlight. */
const HIGHLIGHT_INDEX = Math.floor(quotes.length / 2);

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

function Stars() {
  return (
    <div className="flex gap-1 mb-5" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="#bf1e24"
          stroke="none"
        >
          <path d="M12 2l2.9 6.26 6.87.6-5.2 4.52 1.55 6.72L12 16.54 5.88 20.1l1.55-6.72-5.2-4.52 6.87-.6L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function PeopleBehindSchool() {
  return (
    <section
      className="py-14 bg-[#faf7f2]"
      style={{ fontFamily: "var(--font-instrument), sans-serif" }}
    >
      <div className="max-w-[1560px] mx-auto px-6">
        <motion.div {...fadeUp} className="text-center mb-10">
          <p className="text-[#815b1f] text-[11.5px] font-bold uppercase tracking-[0.18em] mb-4">
            In their words
          </p>
          <h2
            className="text-[#221d22] font-extrabold text-[1.85rem] min-[380px]:text-[2.2rem] md:text-[2.9rem] leading-[1.08] tracking-[-0.02em] mb-5"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            The people behind{" "}
            <span className="whitespace-nowrap">
              <MarkerWord>the school</MarkerWord>.
            </span>
          </h2>
          <p className="text-[#221d22]/70 text-[1.05rem] md:text-[1.2rem] leading-[1.6] max-w-xl mx-auto">
            The vision that shapes every classroom at Khaitan World School, in
            the words of its founder, its leadership, and the families and
            teachers who have been here since the first day.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {quotes.map((q, i) => (
            <motion.figure
              key={q.name}
              {...fadeUp}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: "easeOut" as const,
              }}
              className={`flex h-full flex-col rounded-[20px] px-5 sm:px-[1.6rem] py-5 sm:py-[1.15rem] xl:px-[1.35rem] xl:py-[0.95rem] ${
                i === HIGHLIGHT_INDEX
                  ? "bg-[#f0e9dc]"
                  : "bg-[#faf7f2] border border-[#211921]/12"
              }`}
            >
              <Stars />
              <blockquote className="flex-1 text-[#221d22]/80 text-[0.97rem] xl:text-[0.92rem] leading-[1.6] mb-6">
                {q.quote}
              </blockquote>
              <figcaption className="flex items-center gap-3">
                <span className="w-10 h-10 shrink-0 rounded-full bg-[#9a6f2e]/20 flex items-center justify-center text-[#8f151a] text-xs font-bold">
                  {q.initials}
                </span>
                <span>
                  <span className="block text-[#221d22] font-bold text-[1rem] leading-tight">
                    {q.name}
                  </span>
                  <span className="block text-[#221d22]/60 text-[0.85rem]">
                    {q.role}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
