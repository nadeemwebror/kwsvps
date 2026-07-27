"use client";

import { motion } from "framer-motion";
import StandardHero from "@/components/ui/StandardHero";
import HoverMediaCard from "@/components/ui/HoverMediaCard";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

/** Photos coming soon — each card shows the standard image placeholder. */
const programmes = [
  {
    title: "NGO Collaborations",
    description:
      "Students work with partner NGOs on projects focused on education, environment, and social welfare.",
  },
  {
    title: "Student-Led Drives",
    description:
      "From clothing and book donation drives to awareness campaigns — students initiate and lead meaningful change.",
  },
  {
    title: "Village School Engagements",
    description:
      "Visits to nearby government schools to conduct learning sessions and peer-to-peer activities.",
  },
  {
    title: "Eco Initiatives",
    description:
      "Hands-on environmental efforts like plantation drives, waste reduction, and clean-up campaigns.",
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

export default function CommunityOutreachPage() {
  return (
    <>
      <StandardHero
        title="Community Outreach"
        subtitle="Learning that leaves the campus — and leaves something behind."
      />

      {/* Outreach & social impact */}
      <section className="bg-light-gray py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-10">
            <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Community outreach &amp;{" "}
              <span className="text-maroon">social impact</span>
            </h2>
            <p className="text-warm-gray leading-relaxed max-w-3xl mx-auto">
              We believe in shaping responsible citizens. Our students regularly
              participate in outreach programs that inspire empathy, leadership,
              and real-world change.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {programmes.map((item, i) => (
              <HoverMediaCard
                key={item.title}
                title={item.title}
                description={item.description}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
