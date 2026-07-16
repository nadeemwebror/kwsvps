"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ImagePlus } from "lucide-react";
import { PROGRAMS, PLACEHOLDER_IMAGE } from "@/lib/programs";
import MarkerWord from "@/components/ui/MarkerWord";

const programs = PROGRAMS;

/* Hover content lifted from the reference site's academics cards
   (khaitan-world-ghaziabad.vercel.app) — replaces the default tagline +
   description on hover for the mapped wings. */
const hoverContent: Record<string, { description: string; points: string[] }> = {
  "foundation-school": {
    description:
      "The early years, where curiosity is nurtured through play, inquiry and a balanced literacy programme.",
    points: [
      "Play and inquiry based",
      "Balanced literacy programme",
      "Strong early numeracy",
    ],
  },
  "junior-school": {
    description:
      "Learners build confidence and independence through project-based, real-world learning.",
    points: [
      "Project-based learning",
      "Techzone from Class III",
      "Reading and research skills",
    ],
  },
  "senior-school": {
    description:
      "Critical thinking, collaboration and character, preparing students for the years ahead.",
    points: [
      "Critical thinking",
      "Collaborative projects",
      "Future-ready skills",
    ],
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function LearningPrograms() {
  return (
    <section
      className="py-24 bg-[#faf7f2]"
      style={{ fontFamily: "var(--font-instrument), sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-16"
        >
          <p className="text-[#815b1f] text-[11.5px] font-bold uppercase tracking-[0.18em] mb-4">
            Academics
          </p>
          <h2
            className="text-[#221d22] font-extrabold text-[2.2rem] md:text-[2.9rem] leading-[1.08] tracking-[-0.02em] mb-5"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            One school, every <MarkerWord>stage</MarkerWord> of the journey.
          </h2>
          <p className="text-[#221d22]/70 text-[1.05rem] md:text-[1.2rem] leading-[1.6] max-w-2xl mx-auto">
            From the foundational years to the senior school, each stage is
            built around where your child is right now, held together by our
            six pillars of excellence.
          </p>
        </motion.div>

        {/* 3-column grid of image cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-wrap gap-6"
        >
          {programs.filter((value)=> value.isHomeVisible != false).map((program) => (
            <motion.div
              key={program.slug}
              variants={itemVariants}
              className="min-w-0 [flex:1_1_100%] md:[flex:1_1_40%] lg:[flex:1_1_28%] lg:hover:[flex:3.2_1_28%] transition-all duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)]"
            >
              <Link href={`/academics/${program.slug}`} className="block h-full">
                <div className="group relative rounded-xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300">
                  {/* Image area */}
                  {program.heroImage === PLACEHOLDER_IMAGE ? (
                    <div className="h-72 bg-[#dcd7cd] flex flex-col items-center justify-center gap-2 text-[#221d22]/45">
                      <ImagePlus size={40} className="opacity-70" />
                      <span className="text-sm font-medium">
                        Image Placeholder
                      </span>
                    </div>
                  ) : (
                    <div
                      className="h-72 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url(${program.heroImage})` }}
                    />
                  )}

                  {/* Slim maroon strip — title + class range */}
                  <div className="absolute inset-x-0 bottom-0 bg-charcoal/40 backdrop-blur-[2px] px-5 py-1.5 text-center transition-opacity duration-300 group-hover:opacity-0">
                    <h3
                      className="text-base font-bold text-white drop-shadow-lg"
                      style={{ fontFamily: "var(--font-fraunces), serif" }}
                    >
                      {program.title}
                    </h3>
                    {program.classRange && (
                      <p className="text-white/90 text-[11px] font-semibold leading-tight">
                        {program.classRange}
                      </p>
                    )}
                  </div>

                  {/* Hover state — darkened image with centered content:
                      title drops in from the top, the program's
                      cardDescription (same copy as the academics page cards)
                      rises in from the bottom */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <h3
                      className="text-white text-2xl font-bold drop-shadow-lg -translate-y-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                      style={{ fontFamily: "var(--font-fraunces), serif" }}
                    >
                      {program.title}
                    </h3>
                    <div className="translate-y-6 opacity-0 transition-all duration-500 delay-100 group-hover:translate-y-0 group-hover:opacity-100">
                      <p className="text-white/90 text-sm leading-relaxed drop-shadow mt-3">
                        {hoverContent[program.slug]?.description ??
                          program.cardDescription}
                      </p>
                      {hoverContent[program.slug] && (
                        <ul className="mt-3 space-y-1.5 inline-block text-left">
                          {hoverContent[program.slug].points.map((point) => (
                            <li
                              key={point}
                              className="flex items-center gap-2 text-white/90 text-sm drop-shadow"
                            >
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#f87171"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                                className="shrink-0"
                              >
                                <path d="m5 13 4 4L19 7" />
                              </svg>
                              {point}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
          {/* Invisible spacer — keeps the two cards in the last lg row at
              one-third width so they match the grid above */}
          <div aria-hidden className="hidden lg:block min-w-0 [flex:1_1_28%]" />
        </motion.div>

        {/* Beyond the classroom — reference-style row; plain text (not links)
            with lorem titles until the sections are finalised */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 bg-[#f2ece2] rounded-full px-7 py-4"
        >
          <span className="text-[#815b1f] text-[10.9px] font-bold uppercase tracking-[0.18em]">
            Beyond the classroom
          </span>
          {["Lorem ipsum", "Dolor sit amet", "Consectetur elit"].map((t) => (
            <span
              key={t}
              className="flex items-center gap-1.5 text-[#8f151a] text-[0.92rem] font-semibold cursor-default"
            >
              {t}
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
