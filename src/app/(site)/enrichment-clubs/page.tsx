"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import AdmissionCTA from "@/components/sections/AdmissionCTA";
import ImageSlideshow, { type Slide } from "@/components/ui/ImageSlideshow";

/* ── The clubs on offer, split by the grades they run for ──
   `image` is optional: a club without a photograph yet falls back to the
   maroon tile, so the grid stays even instead of going patchy. Drop a photo
   into public/assets/kotukam/ and add the path to fill one in. */
type Club = { name: string; blurb: string; image?: string };
type ClubGroup = { grades: string; clubs: Club[] };

const clubGroups: ClubGroup[] = [
  {
    grades: "Classes 1 & 2",
    clubs: [
      {
        name: "Chess Club",
        blurb: "First openings, and the patience to think a move ahead.",
        image: "/assets/kotukam/chess-club-card.jpg",
      },
      {
        name: "Fitness First Club",
        blurb: "Games, drills and stretches that build everyday stamina.",
        image: "/assets/kotukam/c12-fitness-first.jpg",
      },
      {
        name: "Self Defence Club",
        blurb: "Simple techniques for staying alert, safe and confident.",
        image: "/assets/kotukam/c12-self-defence.jpg",
      },
      {
        name: "Table Tennis Club",
        blurb: "Grip, serve and footwork, one rally at a time.",
        image: "/assets/kotukam/c12-table-tennis.jpg",
      },
      {
        name: "Jewellery Making",
        blurb: "Beads, threads and clasps turned into wearable pieces.",
        image: "/assets/kotukam/jewellery-making.jpg",
      },
      {
        name: "Fireless Cooking",
        blurb: "No-flame recipes that build kitchen sense and teamwork.",
        image: "/assets/kotukam/c12-fireless-cooking.jpg",
      },
      {
        name: "Paper Craft",
        blurb: "Folding, cutting and layering paper into shapes and scenes.",
        image: "/assets/kotukam/c12-paper-craft.jpg",
      },
      {
        name: "Nature Nurture",
        blurb: "Time outdoors with plants, soil and the changing seasons.",
        image: "/assets/kotukam/c12-nature-nurture.jpg",
      },
      {
        name: "Classical Dance Club",
        blurb: "Posture, rhythm and expression in classical form.",
        image: "/assets/kotukam/c12-classical-dance.jpg",
      },
      {
        name: "Western Dance Club",
        blurb: "Contemporary routines built on beat and coordination.",
        image: "/assets/kotukam/c12-western-dance.jpg",
      },
      {
        name: "Singing Club",
        blurb: "Pitch, breath and the pleasure of singing together.",
        image: "/assets/kotukam/c12-singing.jpg",
      },
      {
        name: "STEM Club",
        blurb: "Hands-on experiments across science, maths and design.",
        image: "/assets/kotukam/c12-stem.jpg",
      },
      {
        name: "Block-Based Coding Club",
        blurb: "First programs built by snapping logic blocks together.",
        image: "/assets/kotukam/c12-block-coding.jpg",
      },
      {
        name: "Theatre",
        blurb: "Stage games that grow voice, movement and confidence.",
        image: "/assets/kotukam/c12-theatre.jpg",
      },
    ],
  },
  {
    grades: "Grades 3 to 10",
    clubs: [
      {
        name: "Public Speaking Club",
        blurb: "Structuring a talk and delivering it with poise.",
        image: "/assets/kotukam/g310-public-speaking.jpg",
      },
      {
        name: "Debate Club",
        blurb: "Researching both sides and arguing a case on the clock.",
        image: "/assets/kotukam/g310-debate.jpg",
      },
      {
        name: "Mind Master Club",
        blurb: "Puzzles, logic and memory games that stretch thinking.",
        image: "/assets/kotukam/g310-mind-master.jpg",
      },
      {
        name: "Mini Business Club",
        blurb: "Planning, pricing and running a small enterprise.",
        image: "/assets/kotukam/g310-mini-business.jpg",
      },
      {
        name: "Weaving Threads Club",
        blurb: "Crochet, weaving and textile work done by hand.",
        image: "/assets/kotukam/g310-weaving-threads.jpg",
      },
      {
        name: "Checkmate Champion Club",
        blurb: "Tactics, endgames and the discipline of tournament play.",
        image: "/assets/kotukam/g310-checkmate.jpg",
      },
      {
        name: "Young Engineers Club",
        blurb: "Circuits, models and working machines built from scratch.",
        image: "/assets/kotukam/g310-young-engineers.jpg",
      },
      {
        name: "Fireless Cooking Club",
        blurb: "Recipes, prep and plating that need no flame.",
        image: "/assets/kotukam/fireless-cooking-v2.jpg",
      },
      {
        name: "Theatre and Storytelling Club",
        blurb: "Script, character and narrative brought to the stage.",
        image: "/assets/kotukam/g310-theatre-storytelling.jpg",
      },
      {
        name: "Gardening Club",
        blurb: "Sowing, tending and harvesting the school garden.",
        image: "/assets/kotukam/g310-gardening.jpg",
      },
      {
        name: "Eco Warriors Club",
        blurb: "Waste, water and green habits turned into action.",
        image: "/assets/kotukam/g310-eco-warriors.jpg",
      },
      {
        name: "Photography Club",
        blurb: "Framing, light and telling a story in a single image.",
        image: "/assets/kotukam/photography-v2.jpg",
      },
      {
        name: "Digital Storytelling Club",
        blurb: "Animation, audio and video shaped into a story.",
        image: "/assets/kotukam/g310-digital-storytelling.jpg",
      },
    ],
  },
];

/* Club photos, shared across both grade bands — each caption describes what the
   photograph shows rather than naming the club. */
const slides: Slide[] = [
  {
    caption: "Building strategy, focus, and critical thinking through chess.",
    image: "/assets/kotukam/chess-v2.jpg",
  },
  {
    caption: "Building confidence through debate, dialogue, and expression.",
    image: "/assets/kotukam/debate-v2.jpg",
  },
  {
    caption: "Learning sustainability through hands-on action.",
    image: "/assets/kotukam/eco-warrior-v2.jpg",
  },
  {
    caption: "Building culinary skills through hands-on cooking.",
    image: "/assets/kotukam/fireless-cooking-v2.jpg",
  },
  {
    caption: "Presenting what it really takes to run a business.",
    image: "/assets/kotukam/mini-business-fair-v1.jpeg",
  },
  {
    caption: "Expressing emotions through drama and movement.",
    image: "/assets/kotukam/theatre-and-storytelling-v2.jpg",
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
          style={{ backgroundImage: "url(/assets/enrichment-clubs-hero.jpg)" }}
          role="img"
          aria-label="Students gathered around a camera on a tripod for an outdoor photography club session"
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
              KAUTUKAM —{" "}
              <span className="text-maroon">Where Interests Take Flight</span>
            </h2>
            <p className="text-warm-gray text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
              KAUTUKAM, our Hobby Club programme, gives students the space to
              discover interests, explore passions and develop skills beyond
              academics. Through choice, creativity and hands-on engagement,
              children build confidence, curiosity, collaboration and a stronger
              sense of who they are.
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
                      className="group relative flex min-h-44 flex-col justify-end overflow-hidden rounded-2xl shadow-sm transition-shadow duration-300 hover:shadow-xl"
                    >
                      {club.image ? (
                        <>
                          {/* Decorative — the club name beside it already says
                              what the photo shows, so it stays out of the
                              accessibility tree. */}
                          <Image
                            src={club.image}
                            alt=""
                            aria-hidden
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          {/* Kept tight to the bottom, where the copy sits, and
                              falling away to clear well before the top — enough
                              to carry white text without dulling the photo. */}
                          <div className="absolute inset-0 bg-linear-to-t from-charcoal/90 via-charcoal/40 to-transparent" />
                        </>
                      ) : (
                        <div className="absolute inset-0 bg-[linear-gradient(135deg,var(--color-maroon-dark)_0%,var(--color-charcoal)_100%)]" />
                      )}

                      <div className="relative px-5 py-0">
                        <h4 className="font-heading text-lg font-bold text-white mb-1">
                          {club.name}
                        </h4>
                        <p className="text-white/80 text-sm mb-3 leading-relaxed">
                          {club.blurb}
                        </p>
                        {/* <div className="w-10 h-0.75 bg-linear-to-r from-gold to-gold-light" /> */}
                      </div>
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
