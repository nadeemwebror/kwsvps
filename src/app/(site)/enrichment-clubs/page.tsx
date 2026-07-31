"use client";

import { motion } from "framer-motion";
import AdmissionCTA from "@/components/sections/AdmissionCTA";
import ImageSlideshow, { type Slide } from "@/components/ui/ImageSlideshow";

/* ── The clubs on offer — one per photo in the gallery below ── */
const clubs = [
  { name: "Chess", kind: "The Strategy And Board Games Club" },
  { name: "Debate", kind: "The Public Speaking Club" },
  { name: "Digital Story Telling", kind: "The Animation And Media Club" },
  { name: "Eco Warrior", kind: "The Environment Club" },
  { name: "Fireless Cooking", kind: "The Cook And Bake Club" },
  { name: "Mini Business Fair", kind: "The Entrepreneurship Club" },
  { name: "Photography", kind: "The Photography Club" },
  { name: "Theatre & Storytelling", kind: "The Theatre Club" },
  { name: "Weaving Threads", kind: "The Textile Design Club" },
  { name: "Young Engineers", kind: "The Engineering And Innovation Club" },
];

/* Club photos — captions match the photo filenames in /public/assets/kotukam */
const slides: Slide[] = [
  { caption: "Chess", image: "/assets/kotukam/chess.jpg" },
  { caption: "Debate", image: "/assets/kotukam/debate.jpeg" },
  {
    caption: "Digital Story Telling",
    image: "/assets/kotukam/digital-story-telling.jpeg",
  },
  { caption: "Eco Warrior", image: "/assets/kotukam/eco-warrior.jpg" },
  {
    caption: "Fireless Cooking",
    image: "/assets/kotukam/fireless-cooking.jpg",
  },
  {
    caption: "Mini Business Fair",
    image: "/assets/kotukam/mini-business-fair.jpeg",
  },
  { caption: "Photography", image: "/assets/kotukam/photography.jpg" },
  {
    caption: "Theatre & Storytelling",
    image: "/assets/kotukam/theatre-and-storytelling.jpeg",
  },
  { caption: "Weaving Threads", image: "/assets/kotukam/weaving-threads.jpeg" },
  { caption: "Young Engineers", image: "/assets/kotukam/young-engineers.jpeg" },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function KautukamPage() {
  return (
    <>
      {/* ══════ HERO ══════ */}
      <section className="relative w-full h-[calc(100vh-88px)] flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/assets/learning_studios.jpg)" }}
          role="img"
          aria-label="Kautukam at Khaitan World School"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.03) 0%, rgba(0,0,0,0.22) 70%, rgba(0,0,0,0.38) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Kautukam
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            Hobby Clubs
          </motion.p>
        </div>
      </section>

      {/* ══════ INTRO + CLUBS ══════ */}
      <section className="bg-light-gray py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-10">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
              Kautukam — <span className="text-maroon">Hobby Clubs</span>
            </h2>
            <p className="text-warm-gray text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
              We at KWS are committed to the holistic development of our
              learners which helps in shaping their personalities. Kautukam will
              ensure that students develop multiple skills while getting an
              opportunity to nurture their passion and promote new interests and
              hobbies, as they get to choose 3 clubs over the year, where
              students will be exposed to 1 club of their choice, over 2
              learning cycles.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {clubs.map((club, i) => (
              <motion.div
                key={club.name}
                {...fadeUp}
                transition={{
                  duration: 0.6,
                  delay: (i % 3) * 0.08,
                  ease: "easeOut" as const,
                }}
                className="bg-[#faf7f2] rounded-2xl px-7 py-5"
              >
                <h3 className="font-heading text-lg font-bold text-charcoal mb-1">
                  {club.name}
                </h3>
                <p className="text-warm-gray text-sm mb-3">{club.kind}</p>
                <div className="w-10 h-[3px] bg-gradient-to-r from-maroon to-gold" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ GALLERY ══════ */}
      <section className="bg-[#faf7f2] py-10 md:py-12">
        <motion.h2
          {...fadeUp}
          className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-8"
        >
          Clubs in <span className="text-maroon">action</span>
        </motion.h2>
        <ImageSlideshow slides={slides} />
      </section>

      <AdmissionCTA />
    </>
  );
}
