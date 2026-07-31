"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import StandardHero from "@/components/ui/StandardHero";
import ImageSlideshow, { type Slide } from "@/components/ui/ImageSlideshow";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

/**
 * The four houses. `flag` is the colour of the house flag and backs the crest
 * exactly as it appears on the flag; `ink` is a darkened version of it that
 * stays legible as text on the cream card.
 */
const houses = [
  {
    name: "Freedom",
    motto: "Curious Minds, Limitless Horizons",
    flag: "#F4D011",
    ink: "#8A7400",
    crest: "/assets/houses/freedom.png",
    body: "A kite on the crest, flying because it is tethered. Freedom is for the ones who ask the next question, follow an idea past the obvious answer, and find how far a thought can travel.",
  },
  {
    name: "Resilience",
    motto: "Every Challenge, A New Beginning",
    flag: "#1B4721",
    ink: "#1B4721",
    crest: "/assets/houses/resilience.png",
    body: "A tree drawn with its roots showing. Resilience is for the ones who hold on through a hard term, treat a setback as a starting point, and grow steadier for having weathered it.",
  },
  {
    name: "Endurance",
    motto: "Patience Shapes Greatness",
    flag: "#3A7DC1",
    ink: "#2C5F94",
    crest: "/assets/houses/endurance.png",
    body: "An hourglass carried on wings. Endurance is for the ones who keep going when the finish is still out of sight, and who know that the slow work is usually the work that lasts.",
  },
  {
    name: "Endeavour",
    motto: "Effort Today, Excellence Tomorrow",
    flag: "#D52027",
    ink: "#B01A20",
    crest: "/assets/houses/endeavour.png",
    body: "A lit torch held high. Endeavour is for the ones who put the hours in before anyone is watching, and who carry that effort forward until the result speaks for itself.",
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
        image="/assets/houses/house-flags-hero.jpg"
        scrim="gradient"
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
              stays with it until they leave. Each one is named for a quality we
              want our students to grow into, and carries its own crest, colour
              and motto onto the field.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5">
            {houses.map((house, i) => (
              <motion.div
                key={house.name}
                {...fadeUp}
                transition={{
                  duration: 0.6,
                  delay: (i % 2) * 0.08,
                  ease: "easeOut" as const,
                }}
                className="bg-[#faf7f2] border border-[#211921]/12 rounded-[20px] overflow-hidden flex flex-col"
              >
                {/* the crest on its own flag colour, as it flies on the field */}
                <div
                  className="flex items-center justify-center py-7"
                  style={{ backgroundColor: house.flag }}
                >
                  <Image
                    src={house.crest}
                    alt={`${house.name} house crest`}
                    width={300}
                    height={350}
                    className="h-28 md:h-32 w-auto"
                  />
                </div>

                <div className="px-[1.6rem] py-[1.4rem]">
                  <h3
                    className="font-serif text-[2rem] font-bold leading-none"
                    style={{ color: house.ink }}
                  >
                    {house.name}
                  </h3>
                  <p className="text-charcoal text-sm font-bold uppercase tracking-[0.18em] mt-2">
                    {house.motto}
                  </p>
                  <span
                    className="block w-12 h-1 rounded-full mt-4"
                    style={{ backgroundColor: house.flag }}
                  />
                  <p className="text-warm-gray leading-relaxed mt-4">
                    {house.body}
                  </p>
                </div>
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
