"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Trophy, Medal, Star } from "lucide-react";
import AdmissionCTA from "@/components/sections/AdmissionCTA";

/* ── School recognition ── */
const schoolRecognition = [
  {
    title: "Times School Survey 2024–25",
    body: "Ranked among the leading emerging schools in Ghaziabad for holistic, future-ready education.",
    year: "2024–25",
  },
  {
    title: "Microsoft Showcase School",
    body: "Recognised by Microsoft for pioneering technology-enabled teaching and learning across classrooms.",
    year: "2024",
  },
  {
    title: "Education World Rankings",
    body: "Featured in Education World's India School Rankings for academic and co-curricular excellence.",
    year: "2024",
  },
  {
    title: "Green School Recognition",
    body: "Acknowledged for sustainability initiatives, environment clubs, and a green, child-safe campus.",
    year: "2023",
  },
];

/* ── Student honours by category ── */
const studentHonours = [
  {
    category: "Academics & Olympiads",
    icon: Star,
    items: [
      "Gold and silver medals at national-level Olympiads in Mathematics, Science, and English.",
      "Top ranks in inter-school quiz and general knowledge competitions across NCR.",
    ],
  },
  {
    category: "Sports",
    icon: Trophy,
    items: [
      "District and state-level podium finishes in chess, taekwondo, and karate championships.",
      "Inter-school honours in football, athletics, and swimming meets.",
    ],
  },
  {
    category: "Arts & Public Speaking",
    icon: Medal,
    items: [
      "Winners at inter-school art, craft, and creative writing competitions.",
      "Best speaker and team awards at debate and declamation events across the region.",
    ],
  },
];

/* ── Photo gallery ── */
const galleryImages = [
  { src: "/assets/kwwsnewawrd.jpg", alt: "KWS students receiving an award" },
  { src: "/assets/kwsaward2.png", alt: "Award ceremony at KWS" },
  { src: "/assets/sports_gallery1.jpg", alt: "Sports champions with medals" },
  { src: "/assets/acadamicup1.jpg", alt: "Academic achievers felicitated" },
  { src: "/assets/inaugurationceremony6.jpg", alt: "Students on stage" },
  { src: "/assets/openday7.jpg", alt: "Celebrating student success" },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function AwardsPage() {
  return (
    <>
      {/* ══════ HERO ══════ */}
      <section className="relative w-full h-[calc(100vh-88px)] flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/assets/kwwsnewawrd.jpg)" }}
          role="img"
          aria-label="Awards at Khaitan World School"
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
            Recognition at KWS
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Awards
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            Awards that reflect real ambition — recognition earned by our
            school and our students, on stages big and small.
          </motion.p>
        </div>
      </section>

      {/* ══════ SCHOOL RECOGNITION ══════ */}
      <section className="py-20 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-14">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
              School <span className="text-maroon">Recognition</span>
            </h2>
            <p className="text-warm-gray text-lg max-w-2xl mx-auto">
              Institutional honours that speak to the strength of our
              programmes, our people, and our purpose.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {schoolRecognition.map((award) => (
              <motion.div
                key={award.title}
                {...fadeUp}
                className="bg-white rounded-2xl shadow-lg p-8 md:p-10"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3 className="font-heading text-xl md:text-2xl font-bold text-charcoal">
                    {award.title}
                  </h3>
                  <span className="shrink-0 text-xs font-bold tracking-widest uppercase text-maroon bg-maroon/10 rounded-full px-4 py-1.5">
                    {award.year}
                  </span>
                </div>
                <div className="w-12 h-[3px] bg-gradient-to-r from-maroon to-gold mb-5" />
                <p className="text-warm-gray text-[17px] leading-relaxed">
                  {award.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ STUDENT HONOURS ══════ */}
      <section className="py-20 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-14">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
              Student <span className="text-maroon">Honours</span>
            </h2>
            <p className="text-warm-gray text-lg max-w-2xl mx-auto">
              From Olympiads to the sports field to the stage — our students
              compete, grow, and win with grace.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {studentHonours.map(({ category, icon: Icon, items }) => (
              <motion.div
                key={category}
                {...fadeUp}
                className="bg-white rounded-2xl shadow-lg p-8"
              >
                <div className="w-12 h-12 rounded-full bg-maroon/10 flex items-center justify-center mb-5">
                  <Icon size={22} className="text-maroon" />
                </div>
                <h3 className="font-heading text-xl font-bold text-charcoal mb-4">
                  {category}
                </h3>
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="text-warm-gray text-[16px] leading-relaxed pl-4 border-l-2 border-gold"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ PHOTO GALLERY ══════ */}
      <section className="py-20 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-14">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
              Moments of <span className="text-maroon">Pride</span>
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
