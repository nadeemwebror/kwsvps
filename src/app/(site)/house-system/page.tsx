"use client";

import { motion } from "framer-motion";
import StandardHero from "@/components/ui/StandardHero";
import ImageSlideshow, { type Slide } from "@/components/ui/ImageSlideshow";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

/**
 * The four houses, all named for the sun. `accent` tints the name and the
 * rule under it so each house reads as its own colour, the way the house
 * flags do.
 */
const houses = [
  {
    name: "भानु",
    roman: "Bhanu",
    accent: "#BF1D26",
    body: "The radiant one. Bhanu stands for brilliance earned through courage and strength — and for carrying that light into everything we do, so our name shines wherever we go.",
  },
  {
    name: "भास्कर",
    roman: "Bhaskar",
    accent: "#9A6F2E",
    body: "The light-maker. Bhaskar's rays show us the difference between right and wrong, driving out what is unworthy in us and leaving a better person behind.",
  },
  {
    name: "सूर्य",
    roman: "Surya",
    accent: "#DE7355",
    body: "The one who wakes the world. Surya stands for discipline and purpose — rising early, finishing what we start, and meeting each day with fresh energy.",
  },
  {
    name: "तेजस",
    roman: "Tejas",
    accent: "#C9A84C",
    body: "Brilliance and spirit. Tejas stands for the strength to stand up for others, to help without being asked, and to leave the world happier than we found it.",
  },
];

/* Photos coming soon — each slide shows the standard image placeholder. */
const slides: Slide[] = [
  { caption: "March past on Sports Day." },
  { caption: "House captains take the oath at the Investiture Ceremony." },
  { caption: "Inter-house athletics in full flow." },
  { caption: "The stands, four colours deep." },
  { caption: "Inter-house cultural showcase." },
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

export default function HouseSystemPage() {
  return (
    <>
      <StandardHero
        title="House System"
        subtitle="Four houses, one spirit — where every student finds a team to belong to, a mentor to look up to, and a stage to step onto."
      />

      {/* The four houses */}
      <section className="bg-[#faf7f2] py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-10">
            <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Our four <span className="text-maroon">houses</span>
            </h2>
            <p className="text-warm-gray leading-relaxed max-w-2xl mx-auto">
              Every student joins a house on the day they join the school, and
              stays with it until they leave. Each one is named for the sun, and
              each carries a quality we want our students to grow into.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5">
            {houses.map((house, i) => (
              <motion.div
                key={house.roman}
                {...fadeUp}
                transition={{
                  duration: 0.6,
                  delay: (i % 2) * 0.08,
                  ease: "easeOut" as const,
                }}
                className="bg-[#faf7f2] border border-[#211921]/12 rounded-[20px] px-[1.6rem] py-[1.4rem]"
              >
                <h3
                  className="font-serif text-[2rem] font-bold leading-none"
                  style={{ color: house.accent }}
                >
                  {house.name}
                </h3>
                <p className="text-charcoal text-sm font-bold uppercase tracking-[0.18em] mt-2">
                  {house.roman}
                </p>
                <span
                  className="block w-12 h-1 rounded-full mt-4"
                  style={{ backgroundColor: house.accent }}
                />
                <p className="text-warm-gray leading-relaxed mt-4">
                  {house.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* House life in pictures */}
      <section className="bg-light-gray py-10 md:py-12">
        <motion.h2
          {...fadeUp}
          className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-8"
        >
          House life at <span className="text-maroon">KWS</span>
        </motion.h2>
        <ImageSlideshow slides={slides} />
      </section>
    </>
  );
}
