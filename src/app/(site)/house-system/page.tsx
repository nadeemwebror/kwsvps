"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import StandardHero from "@/components/ui/StandardHero";
import ImageSlideshow, { type Slide } from "@/components/ui/ImageSlideshow";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

/**
 * The four houses. `flag` is the colour of the house flag — it backs the crest,
 * tints the house name and draws the rule, so each card reads in one colour.
 */
const houses = [
  {
    name: "Freedom",
    motto: "Curious Minds, Limitless Horizons",
    flag: "#F4D011",
    crest: "/assets/houses/freedom.png",
    body: "Freedom celebrates the courage to question, explore and think beyond boundaries. It inspires students to stay curious, embrace possibilities and pursue learning with an open mind and an adventurous spirit.",
  },
  {
    name: "Resilience",
    motto: "Every Challenge, A New Beginning",
    flag: "#1B4721",
    crest: "/assets/houses/resilience.png",
    body: "Resilience celebrates the strength to rise, adapt and keep moving forward when things get difficult. It inspires students to see every challenge not as a setback, but as an opportunity to learn, grow and begin again with greater courage.",
  },
  {
    name: "Endurance",
    motto: "Patience Shapes Greatness",
    flag: "#3A7DC1",
    crest: "/assets/houses/endurance.png",
    body: "Endurance celebrates perseverance, consistency and the quiet strength to stay the course. It inspires students to understand that meaningful growth takes time, and that patience, effort and determination are what shape lasting success.",
  },
  {
    name: "Endeavour",
    motto: "Effort Today, Excellence Tomorrow",
    flag: "#D52027",
    crest: "/assets/houses/endeavour.png",
    body: "Endeavour celebrates the power of purposeful effort, ambition and continuous improvement. It inspires students to give their best each day, knowing that consistent effort today lays the foundation for excellence tomorrow.",
  },
];

/* Runs in the order the Student Council year actually happens: orientation,
   campaign speeches, interviews, polling, then the oath. */
const slides: Slide[] = [
  {
    caption:
      "Introducing students to the Student Council process and purpose.",
    image: "/assets/houses/student-council-orientation.jpg",
  },
  {
    caption:
      "Candidates share their vision and seek peer support.",
    image: "/assets/houses/candidate-speeches.jpg",
  },
  {
    caption: "Candidates face the interview panel for leadership roles.",
    image: "/assets/houses/leadership-interviews.jpg",
  },
  {
    caption: "Student Casting their vote, making their voice count.",
    image: "/assets/houses/online-voting.jpg",
  },
  {
    caption: "Casting a vote for the most suitable candidate.",
    image: "/assets/houses/casting-a-vote.jpg",
  },
  {
    caption: "House office-bearers take their oath at the Investiture Ceremony.",
    image: "/assets/houses/investiture-ceremony.jpg",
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
                    style={{ color: house.flag }}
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
