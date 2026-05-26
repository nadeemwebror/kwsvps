"use client";

import { motion } from "framer-motion";
import AboutSidebar from "@/components/ui/AboutSidebar";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const spaces = [
  {
    name: "School Building",
    desc: "A smart learning environment blending traditional and modern architecture.",
    image: "https://khaitanworld.com/wp-content/uploads/2022/09/1630050447_01.jpg",
  },
  {
    name: "Learning Studios",
    desc: "Physical space as the third teacher, carefully designed for academic mastery.",
    image: "https://khaitanworld.com/wp-content/uploads/2022/09/learning_studios.jpg",
  },
  {
    name: "Corridors & Central Atrium",
    desc: "Wide, spacious corridors with meaningful learning resources.",
    image: "https://khaitanworld.com/wp-content/uploads/2022/09/technology_thumbnail.jpg",
  },
  {
    name: "Creative Arts Studio",
    desc: "Aesthetically designed space with materials for exploring art in different mediums.",
    image: "https://khaitanworld.com/wp-content/uploads/2022/09/library-1-1.jpg",
  },
  {
    name: "Multi-purpose Hall",
    desc: "A collaborative open space for dynamic learning and activities.",
    image: "https://khaitanworld.com/wp-content/uploads/2022/09/1630050562_underbg4.jpg",
  },
  {
    name: "Music Studio",
    desc: "Equipped with interactive whiteboard, sound system, and a variety of instruments.",
    image: "https://khaitanworld.com/wp-content/uploads/2022/09/amphitheatre.jpg",
  },
  {
    name: "Dance Studio",
    desc: "Spacious, well-lit room with mirror wall for different dance techniques.",
    image: "https://khaitanworld.com/wp-content/uploads/2022/09/dance.jpg",
  },
  {
    name: "School Infirmary",
    desc: "Fully equipped 2-bed infirmary with experienced nurse and hospital tie-up.",
    image: "https://khaitanworld.com/wp-content/uploads/2022/10/school_infirmary2.png",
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
      <section className="relative w-full h-[85vh] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://khaitanworld.com/wp-content/uploads/2024/12/kwsschoolup.jpg)",
          }}
          role="img"
          aria-label="Our Spaces — Khaitan World School"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            OUR SPACES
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
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar */}
            <div className="w-full lg:w-80 shrink-0">
              <AboutSidebar />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <motion.h2
                {...fadeUp}
                className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4"
              >
                Explore Our <span className="text-maroon">Spaces</span>
              </motion.h2>
              <motion.p
                {...fadeUp}
                className="text-warm-gray leading-relaxed mb-12 max-w-3xl"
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
                    className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow bg-white"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={space.image}
                        alt={space.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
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
