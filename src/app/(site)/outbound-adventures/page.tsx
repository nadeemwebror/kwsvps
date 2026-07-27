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
  { caption: "Knot-tying on a hill-station expedition." },
  { caption: "Students painting a brighter tomorrow for another school." },
  { caption: "Exploring the wilderness on a national park trail." },
  { caption: "Collaborating on a raft-building challenge." },
  { caption: "Meeting gentle giants at a wildlife sanctuary." },
  { caption: "Little adventurers discovering the world outside." },
  { caption: "The thrill of ziplining across a river valley." },
  { caption: "Younger students meeting their farm buddy." },
  { caption: "Representing the school at an inter-school meet." },
  { caption: "Connecting classroom concepts to real life on a field trip." },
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
