"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import AdmissionCTA from "@/components/sections/AdmissionCTA";

/* ── Achievement cards (placeholder — replace with client-supplied data) ── */
const achievements = [
  {
    title: "National Chess Podium Finish",
    student: "Junior Chess Team",
    event: "National Inter-School Chess Championship",
    year: "2025",
    image: "/assets/acadamicup1.jpg",
  },
  {
    title: "State Taekwondo Gold",
    student: "Middle School Athletes",
    event: "UP State Taekwondo Championship",
    year: "2025",
    image: "/assets/sports_gallery1.jpg",
  },
  {
    title: "Best Delegation Award",
    student: "Senior Debate Team",
    event: "NCR Model United Nations",
    year: "2024",
    image: "/assets/student-_led-_conference1-1.jpg",
  },
  {
    title: "Inter-School Art Championship",
    student: "Visual Arts Club",
    event: "Kala Utsav, Ghaziabad",
    year: "2024",
    image: "/assets/creativenew.jpg",
  },
  {
    title: "Science Olympiad Gold Medals",
    student: "Grades V–VIII",
    event: "National Science Olympiad",
    year: "2024",
    image: "/assets/physicsup1.jpg",
  },
  {
    title: "Football League Champions",
    student: "U-14 Football Squad",
    event: "Ghaziabad Inter-School League",
    year: "2024",
    image: "/assets/sports_new.jpg",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function AchievementsPage() {
  return (
    <>
      {/* ══════ HERO ══════ */}
      <section className="relative w-full h-[calc(100vh-88px)] flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/assets/sports_gallery1.jpg)" }}
          role="img"
          aria-label="Student achievements at Khaitan World School"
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
            Celebrating Our Students
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Achievements
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            Every medal, certificate, and standing ovation tells a story of
            effort, courage, and growth.
          </motion.p>
        </div>
      </section>

      {/* ══════ ACHIEVEMENT GRID ══════ */}
      <section className="py-20 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-14">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
              Recent <span className="text-maroon">Achievements</span>
            </h2>
            <p className="text-warm-gray text-lg max-w-2xl mx-auto">
              A snapshot of what our students have accomplished across
              academics, sports, and the arts.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {achievements.map((item) => (
              <motion.div
                key={item.title}
                {...fadeUp}
                className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[16/10] img-hover-pop">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-7 flex-1 flex flex-col">
                  <span className="text-xs font-bold tracking-widest uppercase text-maroon mb-2">
                    {item.year}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-charcoal mb-2">
                    {item.title}
                  </h3>
                  <p className="text-warm-gray text-[15px] leading-relaxed">
                    <span className="font-semibold text-charcoal">{item.student}</span>
                    {" — "}
                    {item.event}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
