"use client";

import { motion } from "framer-motion";
import AdmissionCTA from "@/components/sections/AdmissionCTA";
import ImageSlideshow, { type Slide } from "@/components/ui/ImageSlideshow";

/* ── The clubs on offer, split by the grades they run for ── */
const clubGroups = [
  {
    grades: "Classes 1 & 2",
    clubs: [
      {
        name: "Chess Club",
        blurb: "First openings, and the patience to think a move ahead.",
      },
      {
        name: "Fitness First Club",
        blurb: "Games, drills and stretches that build everyday stamina.",
      },
      {
        name: "Self Defence Club",
        blurb: "Simple techniques for staying alert, safe and confident.",
      },
      {
        name: "Table Tennis Club",
        blurb: "Grip, serve and footwork, one rally at a time.",
      },
      {
        name: "Jewellery Making",
        blurb: "Beads, threads and clasps turned into wearable pieces.",
      },
      {
        name: "Fireless Cooking",
        blurb: "No-flame recipes that build kitchen sense and teamwork.",
      },
      {
        name: "Paper Craft",
        blurb: "Folding, cutting and layering paper into shapes and scenes.",
      },
      {
        name: "Nature Nurture",
        blurb: "Time outdoors with plants, soil and the changing seasons.",
      },
      {
        name: "Classical Dance Club",
        blurb: "Posture, rhythm and expression in classical form.",
      },
      {
        name: "Western Dance Club",
        blurb: "Contemporary routines built on beat and coordination.",
      },
      {
        name: "Singing Club",
        blurb: "Pitch, breath and the pleasure of singing together.",
      },
      {
        name: "STEM Club",
        blurb: "Hands-on experiments across science, maths and design.",
      },
      {
        name: "Block-Based Coding Club",
        blurb: "First programs built by snapping logic blocks together.",
      },
      {
        name: "Theatre",
        blurb: "Stage games that grow voice, movement and confidence.",
      },
    ],
  },
  {
    grades: "Grades 3 to 10",
    clubs: [
      {
        name: "Public Speaking Club",
        blurb: "Structuring a talk and delivering it with poise.",
      },
      {
        name: "Debate Club",
        blurb: "Researching both sides and arguing a case on the clock.",
      },
      {
        name: "Mind Master Club",
        blurb: "Puzzles, logic and memory games that stretch thinking.",
      },
      {
        name: "Mini Business Club",
        blurb: "Planning, pricing and running a small enterprise.",
      },
      {
        name: "Weaving Threads Club",
        blurb: "Crochet, weaving and textile work done by hand.",
      },
      {
        name: "Checkmate Champion Club",
        blurb: "Tactics, endgames and the discipline of tournament play.",
      },
      {
        name: "Young Engineers Club",
        blurb: "Circuits, models and working machines built from scratch.",
      },
      {
        name: "Fireless Cooking Club",
        blurb: "Recipes, prep and plating that need no flame.",
      },
      {
        name: "Theatre and Storytelling Club",
        blurb: "Script, character and narrative brought to the stage.",
      },
      {
        name: "Gardening Club",
        blurb: "Sowing, tending and harvesting the school garden.",
      },
      {
        name: "Eco Warriors Club",
        blurb: "Waste, water and green habits turned into action.",
      },
      {
        name: "Photography Club",
        blurb: "Framing, light and telling a story in a single image.",
      },
      {
        name: "Digital Storytelling Club",
        blurb: "Animation, audio and video shaped into a story.",
      },
    ],
  },
];

/* Club photos, shared across both grade bands — each caption describes what the
   photograph shows rather than naming the club. */
const slides: Slide[] = [
  {
    caption: "A hall of quiet concentration, board after board.",
    image: "/assets/kotukam/chess.jpg",
  },
  {
    caption: "Teams making their case as the debate timer runs.",
    image: "/assets/kotukam/debate.jpeg",
  },
  {
    caption: "Building an animated story frame by frame.",
    image: "/assets/kotukam/digital-story-telling.jpeg",
  },
  {
    caption: "Turning a discarded bottle into a garden planter.",
    image: "/assets/kotukam/eco-warrior.jpg",
  },
  {
    caption: "Putting a recipe together without lighting a flame.",
    image: "/assets/kotukam/fireless-cooking.jpg",
  },
  {
    caption: "Presenting what it really takes to run a business.",
    image: "/assets/kotukam/mini-business-fair.jpeg",
  },
  {
    caption: "Learning to find the frame through the viewfinder.",
    image: "/assets/kotukam/photography.jpg",
  },
  {
    caption: "A story told with voice, face and full expression.",
    image: "/assets/kotukam/theatre-and-storytelling.jpeg",
  },
  {
    caption: "Yarn and crochet hooks in patient young hands.",
    image: "/assets/kotukam/weaving-threads.jpeg",
  },
  {
    caption: "Heads together over a breadboard and a first circuit.",
    image: "/assets/kotukam/young-engineers.jpeg",
  },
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
      <section className="relative w-full h-hero flex items-end overflow-hidden">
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
            className="text-white font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Kautukam
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.15,
              ease: "easeOut" as const,
            }}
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

          {/* the two grade bands sit side by side, split by a rule */}
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-0">
            {clubGroups.map((group, g) => (
              <div
                key={group.grades}
                className={
                  g > 0
                    ? "border-t border-charcoal/10 pt-10 lg:border-t-0 lg:pt-0 lg:border-l lg:pl-10 xl:pl-12"
                    : "lg:pr-10 xl:pr-12"
                }
              >
                <motion.h3
                  {...fadeUp}
                  className="font-heading text-2xl md:text-3xl font-bold text-charcoal tracking-tight text-center mb-8"
                >
                  {group.grades}
                </motion.h3>

                <div className="grid sm:grid-cols-2 gap-5">
                  {group.clubs.map((club, i) => (
                    <motion.div
                      key={club.name}
                      {...fadeUp}
                      transition={{
                        duration: 0.6,
                        delay: (i % 2) * 0.08,
                        ease: "easeOut" as const,
                      }}
                      className="bg-[#faf7f2] rounded-2xl px-7 py-5"
                    >
                      <h4 className="font-heading text-lg font-bold text-charcoal mb-1">
                        {club.name}
                      </h4>
                      <p className="text-warm-gray text-sm mb-3 leading-relaxed">
                        {club.blurb}
                      </p>
                      <div className="w-10 h-[3px] bg-gradient-to-r from-maroon to-gold" />
                    </motion.div>
                  ))}
                </div>
              </div>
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
