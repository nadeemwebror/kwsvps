"use client";

import { motion } from "framer-motion";
import MarkerWord from "@/components/ui/MarkerWord";

/*
 * Replica of the reference "In their words — The people behind the school."
 * section (khaitan-world-ghaziabad.vercel.app): three quote cards with red
 * star rows, initials avatars, the middle card highlighted in cream.
 */

const quotes = [
  {
    quote:
      "“The purpose of education is not only a successful career. Education is about becoming a more wholesome person: being empathetic, being kind, being a good human being, and being emotionally resilient.”",
    initials: "AK",
    name: "Anirudh Khaitan",
    role: "Chairman and Founder",
    highlight: false,
  },
  {
    quote:
      "“For our children to adapt to a fast-changing world, knowledge alone is not going to be enough. Skills and attitudes, where unlearning and relearning are a regular feature, will play the key role.”",
    initials: "MK",
    name: "Mamta Kapoor",
    role: "Executive Director, Academic",
    highlight: true,
  },
  {
    quote:
      "“वसुधैव कुटुम्बकम्. The school is one close-knit family where parents, teachers and students are valued, involved and equal partners in raising our children.”",
    initials: "KWS",
    name: "Khaitan World School",
    role: "Our founding belief",
    highlight: false,
  },
];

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
      className="py-24 bg-[#faf7f2]"
      style={{ fontFamily: "var(--font-instrument), sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div {...fadeUp} className="text-center mb-14">
          <p className="text-[#815b1f] text-[11.5px] font-bold uppercase tracking-[0.18em] mb-4">
            In their words
          </p>
          <h2
            className="text-[#221d22] font-extrabold text-[2.2rem] md:text-[2.9rem] leading-[1.08] tracking-[-0.02em] mb-5"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            The people behind{" "}
            <span className="whitespace-nowrap">
              <MarkerWord>the school</MarkerWord>.
            </span>
          </h2>
          <p className="text-[#221d22]/70 text-[1.05rem] md:text-[1.2rem] leading-[1.6] max-w-xl mx-auto">
            The vision that shapes every classroom at Khaitan World School, in
            the words of its founder and leadership.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5 items-start max-w-[1060px] mx-auto">
          {quotes.map((q, i) => (
            <motion.figure
              key={q.name}
              {...fadeUp}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: "easeOut" as const,
              }}
              className={`rounded-[20px] p-[1.6rem] ${
                q.highlight
                  ? "bg-[#f0e9dc]"
                  : "bg-[#faf7f2] border border-[#211921]/12"
              }`}
            >
              <Stars />
              <blockquote className="text-[#221d22]/80 text-[0.97rem] leading-[1.6] mb-6">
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
