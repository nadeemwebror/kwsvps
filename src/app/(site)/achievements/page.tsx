"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Award,
  Brain,
  PersonStanding,
  Palette,
  Recycle,
  Target,
  ArrowRight,
} from "lucide-react";
import AdmissionCTA from "@/components/sections/AdmissionCTA";

/* ── Arenas where students excel ── */
const excelAreas = [
  {
    title: "Olympiad gold",
    body: "Our young achievers have won gold medals across the Science Olympiad (9 students), the Math Olympiad (14 students), and the Hindi, English and GK Olympiads.",
    icon: Award,
  },
  {
    title: "Chess",
    body: "Punyashrvan Sharma secured 2nd Runner-Up in the Under-14 category at the 9th Maharathi Inter-School Chess Tournament.",
    icon: Brain,
  },
  {
    title: "Martial arts",
    body: "Taekwondo silver for Punyashrvan Sharma and Vihan Bedwal at the 41st Ghaziabad District Championship, plus karate honours for Ojas Koul.",
    icon: PersonStanding,
  },
  {
    title: "Art and design",
    body: "Sanaaya Shahi won the Excellence Award at the Kiran Nadar Museum Art Battle, and our students swept painting, poetry and broadcasting at CREO International 2025.",
    icon: Palette,
  },
  {
    title: "Sustainability",
    body: "Aadavya Trivedi and Aayansh Pachori won the Trash to Treasure Inter-School Competition, reflecting our Unit for Nature ethos.",
    icon: Recycle,
  },
  {
    title: "Shooting",
    body: "Aradhya Teotia was selected for the prestigious National Shooting Championship, a standout achievement for our sharpshooting star.",
    icon: Target,
  },
];

/* ── Recognition for the school ── */
const schoolRecognition = [
  {
    value: "#1",
    label: "Times School Survey, Ghaziabad Innovators Category, 2024 and 2025",
  },
  {
    value: "2025-26",
    label: "Ranked in the Education World India Rankings",
  },
  {
    value: "2025-26",
    label: "Selected as a Microsoft Showcase School",
  },
];

/* ── Achievement wall gallery ── */
const wallImages = [
  {
    src: "/images/achievements/achievement1.jpg",
    alt: "Achievement board with photographs of the Grade 3 to 6 students who won gold at the Science Olympiad and qualified for Level 2",
  },
  {
    src: "/images/achievements/achievement2.jpg",
    alt: "Achievement board featuring the young mathematicians who won gold at the Maths Olympiad",
  },
  {
    src: "/images/achievements/achievement3.jpg",
    alt: "Achievement board celebrating the students who won the Gold Medal of Excellence at the English Olympiad",
  },
  {
    src: "/images/achievements/achievement4.jpg",
    alt: "Achievement cards for Shristi Sharma's badminton bronze and Vihaan Bedwal's gold at the NCR Seiko Kai Karate Championship",
  },
  {
    src: "/images/achievements/achievement5.jpg",
    alt: "Achievement cards for a sub-junior taekwondo bronze and Punyashrvan Sharma's shooting gold, with students receiving their certificates",
  },
  {
    src: "/images/achievements/achievement6.jpg",
    alt: "Achievement board with the students recognised for their performances at the CREO 2024 International Inter-School Festival",
  },
  {
    src: "/images/achievements/achievement7.jpg",
    alt: "Achievement cards for the CREO creative arts win and the Grade VI top honours in brand design on stage",
  },
  {
    src: "/images/achievements/achievement8.jpg",
    alt: "Achievement cards for Vihaan Bedwal's state karate silver and the Manthan debate winners being felicitated on stage",
  },
];

/* ── Explore more links ── */
const exploreLinks = [
  { label: "See our awards and recognition", href: "/awards" },
  { label: "Read the latest happenings in Spotlight", href: "/spotlight" },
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
          aria-label="Khaitan World School students performing a dance on stage at KalaMahotsav"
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
            Achievements
          </motion.h1>
        </div>
      </section>

      {/* ══════ INTRO ══════ */}
      <section className="pt-12 bg-light-gray">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4"
          >
            Every child has a chance to{" "}
            <span className="text-maroon">shine.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="text-warm-gray text-base md:text-lg leading-relaxed"
          >
            Achievement at Khaitan World School is not reserved for a handful
            of toppers. Across olympiads, the sports field, the art studio and
            the innovation lab, our students keep bringing home medals, titles
            and honours.
          </motion.p>
        </div>
      </section>

      {/* ══════ WHERE OUR STUDENTS EXCEL ══════ */}
      <section className="py-12 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-10">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
              Where our students <span className="text-maroon">excel</span>
            </h2>
            <p className="text-warm-gray text-lg max-w-2xl mx-auto">
              A snapshot of the arenas where KWS children compete and win.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {excelAreas.map((item) => (
              <motion.div
                key={item.title}
                {...fadeUp}
                className="bg-[#faf7f2] rounded-2xl shadow-lg px-7 py-5 flex flex-col"
              >
                <div className="w-12 h-12 rounded-full bg-maroon/10 flex items-center justify-center mb-5">
                  <item.icon className="w-6 h-6 text-maroon" />
                </div>
                <h3 className="font-heading text-xl font-bold text-charcoal mb-2">
                  {item.title}
                </h3>
                <p className="text-warm-gray text-[15px] leading-relaxed">
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ RECOGNITION FOR THE SCHOOL ══════ */}
      <section className="py-12 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-10">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight">
              Recognition for the <span className="text-maroon">school</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {schoolRecognition.map((item) => (
              <motion.div
                key={item.label}
                {...fadeUp}
                className="bg-light-gray rounded-2xl px-8 py-6 text-center"
              >
                <p className="font-heading text-4xl md:text-5xl font-bold text-maroon mb-3">
                  {item.value}
                </p>
                <p className="text-warm-gray text-[15px] leading-relaxed">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ ACHIEVEMENT WALL ══════ */}
      <section className="py-12 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-10">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
              From our <span className="text-maroon">achievement wall</span>
            </h2>
            <p className="text-warm-gray text-lg max-w-2xl mx-auto">
              A look at the students behind the medals, ranks and certificates,
              straight from our achievement board.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wallImages.map((img) => (
              <motion.div
                key={img.src}
                {...fadeUp}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg img-hover-pop"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ EXPLORE MORE ══════ */}
      <section className="py-12 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-10">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight">
              Explore <span className="text-maroon">more</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {exploreLinks.map((link) => (
              <motion.div key={link.href} {...fadeUp}>
                <Link
                  href={link.href}
                  className="bg-light-gray rounded-2xl px-6 py-4 flex items-center gap-4 hover:shadow-lg transition-shadow group"
                >
                  <span className="w-10 h-10 rounded-full bg-maroon/10 flex items-center justify-center flex-shrink-0">
                    <ArrowRight className="w-5 h-5 text-maroon" />
                  </span>
                  <span className="font-semibold text-charcoal group-hover:text-maroon transition-colors">
                    {link.label}
                  </span>
                  <ArrowRight className="w-4 h-4 text-maroon ml-auto flex-shrink-0" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
