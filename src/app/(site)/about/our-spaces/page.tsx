"use client";

import { motion } from "framer-motion";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const spaces = [
  {
    name: "School Building",
    desc: "A smart learning environment blending traditional and modern architecture.",
    image: "/assets/our-spaces-school-building.jpg",
  },
  {
    name: "Learning Studios",
    desc: "Physical space as the third teacher, carefully designed for academic mastery.",
    image: "/assets/our-spaces-learning-studios.jpg",
  },
  {
    name: "Corridors & Central Atrium",
    desc: "Wide, spacious corridors with meaningful learning resources.",
    image: "/assets/technology_thumbnail.jpg",
  },
  {
    name: "Creative Arts Studio",
    desc: "Aesthetically designed space with materials for exploring art in different mediums.",
    image: "/assets/our-spaces-creative-arts-studio.jpg",
  },
  {
    name: "Multi-purpose Hall",
    desc: "A collaborative open space for dynamic learning and activities.",
    image: "/assets/our-spaces-multi-purpose-hall.jpg",
  },
  {
    name: "Music Studio",
    desc: "Equipped with interactive whiteboard, sound system, and a variety of instruments.",
    image: "/assets/our-spaces-music-studio.jpg",
  },
  {
    name: "Dance Studio",
    desc: "Spacious, well-lit room with mirror wall for different dance techniques.",
    image: "/assets/our-spaces-dance-studio.jpg",
  },
  {
    name: "School Infirmary",
    desc: "Fully equipped 2-bed infirmary with experienced nurse and hospital tie-up.",
    image: "/assets/our-spaces-infirmary.jpg",
  },
  {
    name: "Surveillance Room",
    desc: "Centralized Surveillance Room for continuous campus monitoring, safety, and security.",
    image: "/assets/our-spaces-surveillance-room.jpg",
  },
  {
    name: "Sports Arena",
    desc: "A dynamic Sports Arena that builds fitness, teamwork, discipline, and sporting excellence.",
    image: "/assets/our-spaces-sports-arena.jpg",
  },
  {
    name: "Sensory Play Garden",
    desc: "A thoughtfully designed Sensory Play Garden that encourages exploration, movement, creativity, and joyful discovery.",
    image: "/assets/our-spaces-sensory-play-garden.jpg",
  },
  {
    name: "Amphitheatre",
    desc: "An open-air Amphitheatre that brings learning, performances, and shared experiences to life.",
    image: "/assets/our-spaces-amphitheatre.jpg",
  },
  {
    name: "Auditorium",
    desc: "A Stage for Talent, Expression & Confidence",
    image: "/assets/our-spaces-auditorium.jpg",
  },
  {
    name: "Innovation Hub",
    desc: "Where curiosity meets technology, and ideas turn into innovation.",
    image: "/assets/our-spaces-innovation-hub.jpg",
  },
];

/* ------------------------------------------------------------------ */
/*  Animation helpers                                                  */
/* ------------------------------------------------------------------ */

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const stagger = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function OurSpacesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full h-hero flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(/assets/our-spaces-hero.jpg)",
          }}
          role="img"
          aria-label="Children playing in the outdoor play area at Khaitan World School, with the pirate-ship climbing frame and climbing structures"
        />
        <div className="absolute inset-0 bg-black/8" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-28 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Our Spaces
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            World-class facilities designed to inspire learning and creativity.
          </motion.p>
        </div>
      </section>

      {/* Sidebar + Content */}
      <section className="bg-light-gray py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-10">
            <div className="flex-1 min-w-0">
              <motion.h2
                {...fadeUp}
                className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4"
              >
                Explore Our <span className="text-maroon">Spaces</span>
              </motion.h2>
              <motion.p
                {...fadeUp}
                className="text-warm-gray leading-relaxed mb-8 max-w-3xl"
              >
                Every corner of Khaitan World School has been thoughtfully
                designed to foster curiosity, collaboration, and creativity.
                From state-of-the-art learning studios to vibrant creative arts
                spaces, our campus provides the perfect environment for holistic
                growth.
              </motion.p>

              {/* Spaces Cards Grid */}
              <div className="grid md:grid-cols-2 gap-8">
                {spaces.map((space, i) => (
                  <motion.div
                    key={space.name}
                    {...stagger(i * 0.1)}
                    className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow bg-[#faf7f2]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={space.image}
                        alt={space.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="px-6 py-4">
                      <h3 className="font-serif text-xl font-bold text-charcoal mb-2">
                        {space.name}
                      </h3>
                      <p className="text-warm-gray text-sm leading-relaxed">
                        {space.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
