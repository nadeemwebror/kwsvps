"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import AdmissionCTA from "@/components/sections/AdmissionCTA";

/* ── Clubs on offer ── */
const clubs = [
  "Writers Club",
  "Health and Fitness Club",
  "Home Science Club",
  "Theatre Club",
  "Science Club",
  "Sports Club",
  "Tech Club",
  "Public Speaking Club",
  "Creative Arts Club",
  "Environment Club",
  "Cinematography Club",
  "Photography Club",
];

/* ── Stats band ── */
const stats = [
  { value: "3:30pm", label: "optional stay-back each day" },
  { value: "12", label: "clubs to choose from" },
  { value: "Competition", label: "training built into the programme" },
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
            Beyond The Classroom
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
            At KWS, students can choose between day school or staying back for
            enrichment clubs. It is an option built to suit the convenience of
            both parents and students.
          </motion.p>
        </div>
      </section>

      {/* ══════ HOW IT WORKS ══════ */}
      <section className="py-20 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-14">
            <motion.div {...fadeUp} className="flex-1">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-6">
                How enrichment <span className="text-maroon">clubs work</span>
              </h2>
              <p className="text-warm-gray text-lg leading-relaxed mb-6">
                Usually during stay backs there is a focus on helping students
                with schoolwork, but enrichment clubs make the time beneficial
                in other ways as well. Students can stay back till 3:30pm and
                be part of clubs where they participate in a range of
                interesting activities, sports and academics.
              </p>
              <p className="text-warm-gray text-lg leading-relaxed">
                During the programme, students get an opportunity to experience
                and excel in a particular activity or sport, so that they can
                be trained for competitions.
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
                  src="/assets/learning_studios.jpg"
                  alt="Enrichment club session"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════ FROM THE CLASSROOM TO THE FIELD ══════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-14">
            <motion.div {...fadeUp} className="flex-1">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-6">
                From the classroom{" "}
                <span className="text-maroon">to the field</span>
              </h2>
              <p className="text-warm-gray text-lg leading-relaxed mb-6">
                Alongside the academic and creative clubs, students get real
                time on the field. Those who choose a sport train regularly so
                they can experience it, excel in it and be ready for
                competitions.
              </p>
              <p className="text-warm-gray text-lg leading-relaxed">
                The stay-back format gives them the space to practise, build
                skill and enjoy being active, all before 3:30pm.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" as const }}
              className="flex-1 w-full"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden img-hover-pop shadow-lg">
                <Image
                  src="/assets/sports_new.jpg"
                  alt="Club training session on the field"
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
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-6">
          {stats.map((stat) => (
            <motion.div
              key={stat.value}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="font-serif text-4xl md:text-5xl font-bold text-white">
                {stat.value}
              </div>
              <p className="mt-2 text-sm tracking-wide uppercase text-white/70">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════ CLUBS GRID ══════ */}
      <section className="py-20 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-14">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight">
              Clubs on <span className="text-maroon">offer</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {clubs.map((club) => (
              <motion.div
                key={club}
                {...fadeUp}
                className="bg-white rounded-2xl shadow-lg p-7"
              >
                <h3 className="font-heading text-lg font-bold text-charcoal mb-2">
                  {club}
                </h3>
                <div className="w-10 h-[3px] bg-gradient-to-r from-maroon to-gold" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
