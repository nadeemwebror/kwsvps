"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import AdmissionCTA from "@/components/sections/AdmissionCTA";

/* ── Wellbeing pillars ── */
const pillars = [
  {
    title: "Academic Wellbeing",
    intro:
      "Learning at KWS is designed to engage the whole child — building confidence, curiosity, and a genuine love of learning.",
    cards: [
      { name: "Project-Based Learning", desc: "Real-world projects that make learning tangible and memorable." },
      { name: "Experiential Learning", desc: "Learning by doing — in labs, gardens, kitchens, and beyond." },
      { name: "Inquiry-Based Learning", desc: "Questions lead the way; answers are discovered, not dictated." },
      { name: "Social-Emotional-Ethical Learning", desc: "Building empathy, resilience, and sound judgement alongside academics." },
    ],
    image: "/assets/learning_studios.jpg",
    imageAlt: "Students engaged in classroom learning",
  },
  {
    title: "Creative Wellbeing",
    intro:
      "Creativity is a daily practice at KWS. Every child finds a medium — and a voice — of their own.",
    cards: [
      { name: "Dance", desc: "Classical and contemporary forms that build rhythm and expression." },
      { name: "Music", desc: "Vocal and instrumental training for every age group." },
      { name: "Visual Arts", desc: "Drawing, painting, and mixed media in dedicated studios." },
      { name: "Photography", desc: "Framing the world through a young artist's lens." },
      { name: "Theatre", desc: "Drama and stagecraft that build confidence and empathy." },
      { name: "Sculpture", desc: "Working with clay and form to bring ideas to life." },
    ],
    image: "/assets/dance.jpg",
    imageAlt: "Students in a dance performance",
  },
  {
    title: "Physical Wellbeing",
    intro:
      "Strong bodies support strong minds. Our physical education programme develops skill, stamina, and sportsmanship.",
    cards: [
      { name: "Ball Skills", desc: "Foundational coordination and control across sports." },
      { name: "Swimming", desc: "Water confidence and technique with certified coaches." },
      { name: "Team Sports", desc: "Football, handball, and more — learning to win and lose together." },
      { name: "Yoga", desc: "Balance, breathing, and calm for growing minds." },
    ],
    image: "/assets/sports_new.jpg",
    imageAlt: "Students at sports practice",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function WellbeingPage() {
  return (
    <>
      {/* ══════ HERO ══════ */}
      <section className="relative w-full h-[calc(100vh-88px)] flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/assets/emoinner1.jpg)" }}
          role="img"
          aria-label="Whole-child wellbeing at Khaitan World School"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.5) 70%, rgba(0,0,0,0.7) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" as const }}
            className="text-white/80 text-sm font-bold tracking-[0.3em] uppercase mb-3"
          >
            Life @KWS
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Whole-Child Wellbeing
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            At KWS, wellbeing isn&apos;t a programme — it&apos;s the way we
            teach, play, and grow, every single day.
          </motion.p>
        </div>
      </section>

      {/* ══════ PILLARS ══════ */}
      {pillars.map((pillar, idx) => (
        <section key={pillar.title} className="py-20 bg-light-gray">
          <div className="max-w-7xl mx-auto px-6">
            <div
              className={`flex flex-col ${
                idx % 2 !== 0 ? "lg:flex-row-reverse" : "lg:flex-row"
              } items-center gap-14 mb-14`}
            >
              <motion.div {...fadeUp} className="flex-1">
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
                  {pillar.title.split(" ")[0]}{" "}
                  <span className="text-maroon">
                    {pillar.title.split(" ").slice(1).join(" ")}
                  </span>
                </h2>
                <div className="w-12 h-[3px] bg-gradient-to-r from-maroon to-gold mb-6" />
                <p className="text-warm-gray text-lg leading-relaxed">
                  {pillar.intro}
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: idx % 2 !== 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" as const }}
                className="flex-1 w-full"
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden img-hover-pop shadow-lg">
                  <Image
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    fill
                    className="object-cover"
                  />
                </div>
              </motion.div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {pillar.cards.map((card) => (
                <motion.div
                  key={card.name}
                  {...fadeUp}
                  className="bg-white rounded-2xl shadow-lg p-7"
                >
                  <h3 className="font-heading text-lg font-bold text-charcoal mb-2">
                    {card.name}
                  </h3>
                  <p className="text-warm-gray text-[15px] leading-relaxed">
                    {card.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <AdmissionCTA />
    </>
  );
}
