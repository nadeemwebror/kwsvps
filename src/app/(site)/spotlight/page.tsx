"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import AdmissionCTA from "@/components/sections/AdmissionCTA";

/* ── Highlights, newest first (placeholder — replace with client-supplied data) ── */
const highlights = [
  {
    title: "Annual Day Celebrations",
    date: "March 2025",
    desc: "Students across grades lit up the stage with music, dance, and theatre in a grand celebration of the year gone by.",
    image: "/assets/inaugurationceremony6.jpg",
  },
  {
    title: "National Sports Day",
    date: "August 2024",
    desc: "A day of races, matches, and team spirit as the whole school celebrated fitness and fair play.",
    image: "/assets/sports_new.jpg",
  },
  {
    title: "Student-Led Conferences",
    date: "July 2024",
    desc: "Learners took charge of their own progress reviews, presenting portfolios and goals to their parents.",
    image: "/assets/student-_led-_conference1-1.jpg",
  },
  {
    title: "Christmas Carnival",
    date: "December 2024",
    desc: "Carols, crafts, and community cheer — the KWS family came together for a joyful winter celebration.",
    image: "/assets/christmas1.jpg",
  },
  {
    title: "Open Day",
    date: "May 2024",
    desc: "Families explored classrooms, met mentors, and experienced a day in the life of a KWS learner.",
    image: "/assets/openday7.jpg",
  },
  {
    title: "SEWA Community Drive",
    date: "April 2024",
    desc: "Students led a community outreach initiative, putting our values of service and empathy into action.",
    image: "/assets/citizennew.jpg",
  },
];

/* ── Gallery strip ── */
const galleryImages = [
  { src: "/assets/dance.jpg", alt: "Dance performance" },
  { src: "/assets/creativenew.jpg", alt: "Art and craft session" },
  { src: "/assets/technew.jpg", alt: "Technology lab" },
  { src: "/assets/sports_gallery1.jpg", alt: "Sports meet" },
  { src: "/assets/ParentWalk-in.jpg", alt: "Parent walk-in" },
  { src: "/assets/learning_studios.jpg", alt: "Learning studios" },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function SpotlightPage() {
  return (
    <>
      {/* ══════ HERO ══════ */}
      <section className="relative w-full h-[calc(100vh-88px)] flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/assets/inaugurationceremony6.jpg)" }}
          role="img"
          aria-label="Students performing at Khaitan World School"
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
            Spotlight
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            A living record of school life — the milestones, performances, and
            everyday moments that make KWS what it is.
          </motion.p>
        </div>
      </section>

      {/* ══════ RECENT HIGHLIGHTS ══════ */}
      <section className="py-20 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-14">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
              Recent <span className="text-maroon">Highlights</span>
            </h2>
            <p className="text-warm-gray text-lg max-w-2xl mx-auto">
              The latest from our classrooms, stages, and playing fields.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {highlights.map((item) => (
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
                    {item.date}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-charcoal mb-2">
                    {item.title}
                  </h3>
                  <p className="text-warm-gray text-[15px] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ GALLERY STRIP ══════ */}
      <section className="py-20 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-14">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
              Life at KWS, <span className="text-maroon">in Pictures</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {galleryImages.map((img) => (
              <motion.div
                key={img.src}
                {...fadeUp}
                className="relative aspect-[4/3] rounded-xl overflow-hidden img-hover-pop shadow-lg"
              >
                <Image src={img.src} alt={img.alt} fill className="object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
