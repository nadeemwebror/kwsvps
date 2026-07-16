"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import AdmissionCTA from "@/components/sections/AdmissionCTA";

/* ── Clubs on offer ── */
const clubs = [
  { name: "Writers Club", desc: "Storytelling, poetry, and journalism for young wordsmiths." },
  { name: "Health & Fitness Club", desc: "Building strong bodies and stronger habits, one session at a time." },
  { name: "Home Science Club", desc: "Practical life skills — from nutrition to needlework." },
  { name: "Theatre Club", desc: "Voice, movement, and stagecraft for confident performers." },
  { name: "Science Club", desc: "Experiments, models, and curiosity beyond the classroom." },
  { name: "Sports Club", desc: "Structured coaching and competition training across disciplines." },
  { name: "Tech Club", desc: "Coding, robotics, and digital creation for future innovators." },
  { name: "Public Speaking Club", desc: "Debate, declamation, and the art of being heard." },
  { name: "Creative Arts Club", desc: "Painting, craft, and design in every medium imaginable." },
  { name: "Environment Club", desc: "Green initiatives that turn young learners into changemakers." },
  { name: "Cinematography Club", desc: "Storyboarding, shooting, and editing short films." },
  { name: "Photography Club", desc: "Learning to see the world through a lens." },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function EnrichmentClubsPage() {
  return (
    <>
      {/* ══════ HERO ══════ */}
      <section className="relative w-full h-[calc(100vh-88px)] flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/assets/learning_studios.jpg)" }}
          role="img"
          aria-label="Enrichment clubs at Khaitan World School"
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
            Beyond the Bell
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Enrichment Clubs
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            An optional stay-back programme where passions turn into skills —
            and skills turn into achievements.
          </motion.p>
        </div>
      </section>

      {/* ══════ HOW IT WORKS ══════ */}
      <section className="py-20 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-14">
            <motion.div {...fadeUp} className="flex-1">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-6">
                How Enrichment <span className="text-maroon">Clubs Work</span>
              </h2>
              <p className="text-warm-gray text-lg leading-relaxed mb-6">
                After the regular school day, students can choose to stay back
                and immerse themselves in the activities they love most. Each
                club is mentored by trained facilitators and follows a
                structured programme that builds real skills over the year.
              </p>
              <p className="text-warm-gray text-lg leading-relaxed">
                From the classroom to the field, clubs feed directly into
                inter-school competitions, exhibitions, and performances — so
                every learner has a stage to shine on.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" as const }}
              className="flex-1 w-full"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden img-hover-pop shadow-lg">
                <Image
                  src="/assets/sports_new.jpg"
                  alt="Club training session"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════ STATS BAND ══════ */}
      <section className="py-16 bg-maroon">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-3 gap-6">
          <AnimatedCounter
            value={12}
            label="Clubs to Choose From"
            numberClassName="text-white"
            labelClassName="text-white/70"
          />
          <AnimatedCounter
            value={90}
            suffix=" min"
            label="Optional Stay-Back Daily, Till 3:30pm"
            numberClassName="text-white"
            labelClassName="text-white/70"
          />
          <AnimatedCounter
            value={100}
            suffix="%"
            label="Competition Training Built In"
            numberClassName="text-white"
            labelClassName="text-white/70"
          />
        </div>
      </section>

      {/* ══════ CLUBS GRID ══════ */}
      <section className="py-20 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-14">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
              Clubs on <span className="text-maroon">Offer</span>
            </h2>
            <p className="text-warm-gray text-lg max-w-2xl mx-auto">
              Twelve ways to explore, express, and excel.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {clubs.map((club) => (
              <motion.div
                key={club.name}
                {...fadeUp}
                className="bg-white rounded-2xl shadow-lg p-7"
              >
                <h3 className="font-heading text-lg font-bold text-charcoal mb-2">
                  {club.name}
                </h3>
                <div className="w-10 h-[3px] bg-gradient-to-r from-maroon to-gold mb-3" />
                <p className="text-warm-gray text-[15px] leading-relaxed">
                  {club.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
