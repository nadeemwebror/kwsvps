"use client";

import { motion } from "framer-motion";
import StandardHero from "@/components/ui/StandardHero";
import ImageSlideshow, { type Slide } from "@/components/ui/ImageSlideshow";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

/** Placeholder captions — swap for the real ones when the photos arrive. */
const slides: Slide[] = [
  {
    caption: "Circle time, stretching into the day together.",
    image: "/assets/seel/circle-time-final.jpg",
  },
  {
    caption: "The SEEL Week board, one hand at a time.",
    image: "/assets/seel/seel-week-board-final.jpg",
  },
  {
    caption: "A class pins up its SEEL Week reflections.",
    image: "/assets/seel/seel-week-reflections-final.jpg",
  },
  {
    caption: "Grade 5: compliment cards and a friendship pledge.",
    image: "/assets/seel/seel-week-grade5-final.jpg",
  },
  {
    caption: "Grade 3: a week of pledges, cards and reflections.",
    image: "/assets/seel/seel-week-grade3-final.jpg",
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

export default function SocioEmotionalEthicalLearningPage() {
  return (
    <>
      <StandardHero
        title="Socio-Emotional Ethical Learning"
        subtitle="Values, empathy and accountability, taught as deliberately as any subject on the timetable."
        image="/assets/seel/banner.jpg"
        scrim="gradient"
      />

      {/* Programme intro */}
      <section className="bg-[#faf7f2] py-10 md:py-12">
        <div className="max-w-4xl mx-auto px-6">
          <motion.h2
            {...fadeUp}
            className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-6"
          >
            Socio-Emotional Ethical{" "}
            <span className="text-maroon">Learning</span>
          </motion.h2>
          <motion.p
            {...fadeUp}
            className="text-warm-gray leading-relaxed text-base md:text-lg text-center"
          >
            The emphasis is placed on nurturing robust social, ethical values,
            and emotional intelligence to cultivate responsible citizenship.
            This involves fostering respect for diverse people and cultures to
            promote sustainability. By prioritising these aspects in education,
            individuals are equipped with the necessary tools to engage in
            ethical decision-making and empathetic understanding. Through this
            holistic approach, students develop a profound sense of
            accountability and empathy, contributing positively to
            society&apos;s well-being. It fosters a culture of inclusivity and
            cooperation, essential for maintaining harmonious relationships with
            others and the environment, ensuring a sustainable and thriving
            future for all.
          </motion.p>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-light-gray py-10 md:py-12">
        <motion.h2
          {...fadeUp}
          className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-8"
        >
          In <span className="text-maroon">practice</span>
        </motion.h2>
        <ImageSlideshow slides={slides} />
      </section>
    </>
  );
}
