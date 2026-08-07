"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import StandardHero from "@/components/ui/StandardHero";
import ImageSlideshow, { type Slide } from "@/components/ui/ImageSlideshow";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

/**
 * Captions describe the kind of trip each slide shows. Photos coming soon —
 * every slide falls back to the standard image placeholder until set.
 */
const slides: Slide[] = [
  {
    caption: "Harnessed up, learning to trust the rope.",
    image: "/assets/outbound-adventures/rope-belay.jpg",
  },
  {
    caption: "Up among the branches on the high ropes.",
    image: "/assets/outbound-adventures/high-ropes.jpg",
  },
  {
    caption: "Finding the next hold on the climbing wall.",
    image: "/assets/outbound-adventures/climbing-wall.jpg",
  },
  {
    caption: "Threading a teammate through the rope web.",
    image: "/assets/outbound-adventures/rope-web.jpg",
  },
  {
    caption: "Working a numbered-grid challenge as a team.",
    image: "/assets/outbound-adventures/grid-challenge.jpg",
  },
  {
    caption: "The whole group circles the same problem.",
    image: "/assets/outbound-adventures/grid-challenge-wide.jpg",
  },
  {
    caption: "First light on the riverbed at Jim Corbett.",
    image: "/assets/outbound-adventures/riverbed-group.jpg",
  },
  {
    caption: "A briefing on the rocks before the day begins.",
    image: "/assets/outbound-adventures/riverbed-briefing.jpg",
  },
  {
    caption: "A hand-drawn record of the village they visited.",
    image: "/assets/outbound-adventures/corbett-poster.jpg",
  },
  {
    caption: "A night at the telescope, hunting for planets.",
    image: "/assets/outbound-adventures/stargazing.jpg",
  },
];

/**
 * The two named programmes, collapsed into the +/− accordion the Our Community
 * pages use — the page opens on the intro rather than a wall of text, and a
 * visitor can go straight to the stage that applies to their own child.
 */
const programmes: { title: string; body: string[] }[] = [
  {
    title: "Khoj: Discovering Learning in the Real World",
    body: [
      "Beginning from Grade 3, Khoj takes students beyond the school campus through carefully planned day visits and extended educational trips. True to its name, Khoj encourages curiosity and discovery—helping children connect what they learn in the classroom with the world around them.",
    ],
  },
  {
    title: "Saksham: Building Strength from Within",
    body: [
      "Introduced for senior students, Saksham focuses on developing the attitudes and mindsets that prepare young people for life. Anchored in the school's philosophy of Be More, Be Better, these outbound experiences challenge students to step beyond their comfort zones, persevere through difficulty, collaborate with others and recognise their own potential.",
      "Every journey includes purposeful opportunities for reflection, enabling students to understand their choices, learn from their experiences and return with greater confidence, resilience and self-awareness.",
    ],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function OutboundAdventuresPage() {
  // Accordion state — starts closed, one programme open at a time.
  const [openBlock, setOpenBlock] = useState<number | null>(null);

  return (
    <>
      <StandardHero
        title="Outbound Adventures"
        subtitle="Expeditions, team challenges and time outdoors — the part of the year students remember longest."
        image="/assets/outbound-adventures/banner.jpg"
        scrim="gradient"
      />

      {/* Programme intro */}
      <section className="bg-[#faf7f2] py-10 md:py-12">
        <div className="max-w-4xl mx-auto px-6">
          <motion.h2
            {...fadeUp}
            className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-6"
          >
            Outbound Adventures:{" "}
            <span className="text-maroon">Learning Beyond the Classroom</span>
          </motion.h2>
          <motion.div
            {...fadeUp}
            className="space-y-5 text-warm-gray leading-relaxed text-base md:text-lg text-center"
          >
            <p>
              Our outbound programmes are thoughtfully designed experiential
              journeys that enable students to explore, question, reflect and
              grow through meaningful real-world experiences.
            </p>
          </motion.div>

          {/* +/− accordion, the same bar the Our Community pages and the FAQ
              page use: maroon while open, paper while closed, one at a time. */}
          <div className="mt-10 space-y-3 text-left">
            {programmes.map((programme, index) => {
              const isOpen = openBlock === index;
              return (
                <motion.div
                  key={programme.title}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ delay: index * 0.05, duration: 0.4, ease: "easeOut" as const }}
                  className="rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() => setOpenBlock(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className={`w-full text-left px-6 py-5 flex items-center justify-between gap-4 transition-colors duration-300 ${
                      isOpen
                        ? "bg-maroon text-white"
                        : "bg-white text-charcoal hover:bg-taupe/10"
                    }`}
                  >
                    <h3 className="font-serif text-lg font-semibold flex-1">
                      {programme.title}
                    </h3>
                    <span className="flex-shrink-0">
                      {isOpen ? (
                        <Minus size={20} className="text-white" />
                      ) : (
                        <Plus size={20} className="text-maroon" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" as const }}
                        className="overflow-hidden"
                      >
                        <div className="bg-white px-6 py-5 space-y-4">
                          {programme.body.map((paragraph) => (
                            <p
                              key={paragraph}
                              className="text-warm-gray leading-relaxed"
                            >
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            {...fadeUp}
            className="mt-10 space-y-5 text-warm-gray leading-relaxed text-base md:text-lg text-center"
          >
            <p>
              Together, Khoj and Saksham ensure that every outbound experience
              has a clear purpose. They are not simply trips, but powerful
              learning journeys&mdash;carefully planned to create lessons,
              memories and insights that remain with students long after they
              return.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Trips in pictures */}
      <section className="bg-light-gray py-10 md:py-12">
        <motion.h2
          {...fadeUp}
          className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-8"
        >
          Out in the <span className="text-maroon">field</span>
        </motion.h2>
        <ImageSlideshow slides={slides} />
      </section>
    </>
  );
}
