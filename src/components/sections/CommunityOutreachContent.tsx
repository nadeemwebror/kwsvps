"use client";

import { motion } from "framer-motion";
import StandardHero from "@/components/ui/StandardHero";
import ImageSlideshow, { type Slide } from "@/components/ui/ImageSlideshow";
import HoverMediaCard from "@/components/ui/HoverMediaCard";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

/** Photos coming soon — cards without an `image` show the standard placeholder. */
const programmes = [
  {
    title: "NGO Collaborations",
    description:
      "Students work with partner NGOs on projects focused on education, environment, and social welfare.",
    // Moved out of the slideshow: "Cartons packed for Butterflies, ready to go."
    image: "/assets/community-outreach/butterflies-cartons.jpg",
  },
  {
    title: "Student-Led Drives",
    description:
      "From clothing and book donation drives to awareness campaigns — students initiate and lead meaningful change.",
    // Moved out of the slideshow: "Students teaching our support staff to read and write."
    image: "/assets/community-outreach/staff-literacy.jpg",
  },
  {
    title: "Village School Engagements",
    description:
      "Visits to nearby government schools to conduct learning sessions and peer-to-peer activities.",
    image: "/assets/community-outreach/village-farm-visit.jpg",
  },
  {
    title: "Eco Initiatives",
    description:
      "Hands-on environmental efforts like plantation drives, waste reduction, and clean-up campaigns.",
    image: "/assets/community-outreach/eco-plantation.jpg",
  },
];

const slides: Slide[] = [
  {
    caption: "Planting a sapling in a village school yard.",
    image: "/assets/community-outreach/sapling-plantation.jpg",
  },
  {
    caption: "Learning about local plants from a village elder.",
    image: "/assets/community-outreach/village-plants.jpg",
  },
  {
    caption: "Grinding grain the traditional way on a village visit.",
    image: "/assets/community-outreach/village-grinding.jpg",
  },
  {
    caption: "Notebooks out for a session in the village.",
    image: "/assets/community-outreach/village-session.jpg",
  },
  {
    caption: "Sorting the clothes and bags collected for donation.",
    image: "/assets/community-outreach/donation-sorting.jpg",
  },
  {
    caption: "Handing over a cheque to the Butterflies NGO.",
    image: "/assets/community-outreach/butterflies-cheque.jpg",
  },
  {
    caption: "Collecting for the Robin Hood Army food drive.",
    image: "/assets/community-outreach/robin-hood-army.jpg",
  },
  {
    caption: "At the Bhagirath Sewa Sansthan stall.",
    image: "/assets/community-outreach/ngo-stall.jpg",
  },
  {
    caption: "A wellbeing circle for the school's support staff.",
    image: "/assets/community-outreach/staff-circle.jpg",
  },
  {
    caption: "Letters from KWS students reaching ITBP jawans.",
    image: "/assets/community-outreach/itbp-letters.jpg",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

/* ------------------------------------------------------------------ */
/*  Body                                                               */
/* ------------------------------------------------------------------ */

/**
 * The outreach programme, shared by /community-outreach and /sewa. Both menu
 * entries lead to the same programme — only the hero wording differs, so the
 * body below is written once and the hero text is passed in.
 */
export default function CommunityOutreachContent({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <>
      <StandardHero
        title={title}
        subtitle={subtitle}
        image="/assets/community-outreach/banner.jpg"
        scrim="gradient"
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
                image={item.image}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>
      {/* Photo gallery */}
      <section className="bg-[#faf7f2] py-10 md:py-12">
        <motion.h2
          {...fadeUp}
          className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-8"
        >
          Outreach in <span className="text-maroon">pictures</span>
        </motion.h2>
        <ImageSlideshow slides={slides} />
      </section>
    </>
  );
}
