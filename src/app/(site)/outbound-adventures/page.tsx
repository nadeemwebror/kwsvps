"use client";

import { motion } from "framer-motion";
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
            Building character and fostering{" "}
            <span className="text-maroon">resilience</span>
          </motion.h2>
          <motion.div
            {...fadeUp}
            className="space-y-5 text-warm-gray leading-relaxed text-base md:text-lg text-center"
          >
            <p>
              Outbound Adventures is a full educational programme built around
              the outdoors — expeditions, team-building and learning by doing.
              Students take on real challenges away from the classroom, the kind
              that stretch them physically and mentally in equal measure.
            </p>
            <p>
              The team activities are deliberately non-competitive. Collaboration,
              problem-solving and decision-making are what get practised, in a
              setting where it is safe to try and to fail. What comes back with
              them is stronger friendships, a steadier sense of discipline, and
              memories they keep for years.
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
