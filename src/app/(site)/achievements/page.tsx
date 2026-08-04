"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import AdmissionCTA from "@/components/sections/AdmissionCTA";

/* ── Recent highlights (synced with reference site, newest first) ── */
const highlights = [
  {
    title: "Mathematical excellence",
    desc: "We recognised the outstanding performances of our students in Round 1 of the Aryabhatta National Maths Competition, reflecting their aptitude, perseverance and critical thinking.",
  },
  {
    title: "Inter-House Football Championship 2026-27",
    desc: "The whole school turned into a football arena, promoting teamwork, discipline, leadership, healthy competition and the true essence of sportsmanship.",
  },
  {
    title: "LC1 Culmination",
    desc: "LC1 learners became proud storytellers of their own growth as classrooms transformed into galleries of children's work, with parents joining in as co-learners.",
  },
  {
    title: "Microsoft Showcase School 2025-26",
    desc: "A Microsoft Elevate certificate recognises Khaitan World School as a Microsoft Showcase School for 2025-26.",
  },
  {
    title: "Education World India Rankings 2025-26",
    desc: "A testament to the rigorous and holistic learning ecosystem at KWS, and our commitment to assessment methods that truly measure understanding.",
  },
  {
    title: "Times School Survey, number one Innovators",
    desc: "Ranked first in the Innovators Category, reflecting our commitment to innovation, excellence and future-ready education. Thank you to our educators, learners and parents.",
  },
  {
    title: "CREO International 2025",
    desc: "Our artists and innovators left us spellbound at the 13th CREO International inter-school competition at Nehru World School, Ghaziabad, across painting, poetry and broadcasting.",
  },
  {
    title: "Kiran Nadar Museum Art Battle",
    desc: "Sanaaya Shahi of Grade 8A won the Excellence Award and secured a spot in the national finals at the Art Battle, Season 5.",
  },
  {
    title: "National Sports Day",
    desc: "We commemorated National Sports Day honouring hockey legend Major Dhyan Chand, bringing together students from Grades 5 to 9 at the school Skating Rink.",
  },
  {
    title: "Lynkube Young Leadership Summit 2026",
    desc: "Our Student Council joined a two-day summit, building leadership, communication, teamwork, creativity and critical thinking through interactive workshops.",
  },
  {
    title: "National Shooting Championship",
    desc: "Aradhya Teotia, our sharpshooting star, was officially selected for the prestigious National Shooting Championship.",
  },
  {
    title: "Utsav 2026",
    desc: "Our Foundation students dazzled with graceful dances, a colourful ramp walk showcasing states, and a powerful skit bringing our freedom fighters to life.",
  },
  {
    title: "Once Upon Our Time, Annual Day 2026",
    desc: "An evening of nostalgia, storytelling, music and dance, from Vikram and Betal to Malgudi Days, celebrating values that connect generations.",
  },
  {
    title: "KalaMahotsav 2025-26",
    desc: "Grades 3 to 8 transformed the stage into a celebration of colour, confidence and creativity, from powerful performances to seamless production and media handling.",
  },
  {
    title: "JEE Mains 2025-26",
    desc: "Our students delivered an exceptional performance in JEE Mains Session 2025-26, with Tarun Kumar securing the 99.99 percentile, Yash Arora 99.42, Nitya Sindhu 99.23 and Avni Aggarwal 99.03.",
  },
  {
    title: "Class XII Stars of 2026",
    desc: "Manvika Arora, Yashika Kaushik, Samridhi Kumari and Nitya Sindhu led a Class XII cohort that achieved a school average of 88.19 per cent and a median of 89 per cent.",
  },
  {
    title: "School Youth Ideathon 2025",
    desc: "Class 7 students Reet Sachdeva, Pearl Kumar, Anvi Manglam and Aaradhya Maheshwari secured places among the Top 2000 National Finalists of the School Youth Ideathon 2025.",
  },
  {
    title: "Sangam 2025 in the press",
    desc: "Our inter-school fest, Sangam: Confluence of Talent 2025, was spotlighted in Hindustan Times and Times of India NIE, honouring over 120 young participants.",
  },
  {
    title: "The Big Gig",
    desc: "Our first-ever Big Gig workshop and concert saw the school band Symphonia open the show, with rock band Meter Down leading an immersive workshop.",
  },
  {
    title: "Cyber Safety Awareness",
    desc: "Mr. Tandon, who has trained officers across police academies in India, led an engaging session on online safety, cyber ethics and responsible digital behaviour.",
  },
  {
    title: "Math Week and Math-O-Bola",
    desc: "Day one of Math Week, held in honour of Ramanujan's birthday, saw students dive into Math-O-Bola, combining quick calculations, number sense and teamwork.",
  },
  {
    title: "Prajwal Diwali Mela 2025",
    desc: "Stalls showcasing student creativity, along with food and games, brought the KWS family together for a lively Diwali mela.",
  },
  {
    title: "Investiture Ceremony 2024-25",
    desc: "The school held its Investiture Ceremony for the Prefectorial Board of the academic year 2024-25, marking a new era of student leadership.",
  },
  {
    title: "A new chapter in sport",
    desc: "Asheesh Kumar Sharma, Director Projects at Khaitan Education Centre, was appointed Vice President of the District Olympic Association, Gautam Buddha Nagar.",
  },
];

/* ── Gallery strip (local placeholder images) ── */
const galleryImages = [
  { src: "/spotlight/2025_02_kala1.jpg", alt: "KalaMahotsav art showcase" },
  { src: "/spotlight/2025_05_kwsdance.jpg", alt: "Dance performance" },
  { src: "/spotlight/2025_05_runway.jpg", alt: "Student runway showcase" },
  { src: "/spotlight/2025_05_bookspot.jpg", alt: "Reading spotlight" },
  { src: "/spotlight/2025_07_summer2.jpg", alt: "Summer programme" },
  { src: "/spotlight/2023_03_kalamahotsav1.jpg", alt: "KalaMahotsav celebration" },
];

/* ── Explore more links ── */
const exploreLinks = [
  { label: "See our awards and recognition", href: "/awards" },
  { label: "Read school news and press", href: "/news" },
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
      <section className="relative w-full h-hero flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/assets/inaugurationceremony6.jpg)" }}
          role="img"
          aria-label="Khaitan World School students singing on stage at a cultural evening"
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
            Achievements
          </motion.h1>
        </div>
      </section>

      {/* ══════ SIDEBAR + CONTENT LAYOUT ══════ */}
      <section className="bg-[#faf7f2] py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-10">
            <div className="flex-1 min-w-0">
              {/* ══════ INTRO ══════ */}
              <div className="bg-light-gray rounded-2xl px-8 py-6 md:px-10 md:py-7 shadow-sm mb-8">
                <div className="max-w-3xl mx-auto text-center">
                  <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4"
          >
            The everyday happenings at{" "}
            <span className="text-maroon">KWS.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="text-warm-gray text-base md:text-lg leading-relaxed"
          >
            Assemblies, competitions, festivals, field trips and quiet moments
            of growth. This is where we capture the life of the school as it
            unfolds, and celebrate the students and teachers who make it
            happen.
          </motion.p>
                </div>
              </div>

              {/* ══════ RECENT HIGHLIGHTS ══════ */}
              <div className="bg-light-gray rounded-2xl px-8 py-6 md:px-10 md:py-7 shadow-sm mb-8">
                <motion.div {...fadeUp} className="text-center mb-10">
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
                    Recent <span className="text-maroon">highlights</span>
                  </h2>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                  {highlights.map((item) => (
                    <motion.div
                      key={item.title}
                      {...fadeUp}
                      className="bg-[#faf7f2] border border-gray-100 rounded-2xl shadow-lg overflow-hidden flex flex-col"
                    >
                      <div className="px-7 py-5 flex-1 flex flex-col">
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

              {/* ══════ GALLERY STRIP ══════ */}
              <div className="bg-light-gray rounded-2xl px-8 py-6 md:px-10 md:py-7 shadow-sm mb-8">
                <motion.div {...fadeUp} className="text-center mb-10">
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
                    Life at KWS, <span className="text-maroon">in pictures</span>
                  </h2>
                  <p className="text-warm-gray text-lg max-w-2xl mx-auto">
                    Real moments from stages, competitions and celebrations across
                    the year.
                  </p>
                </motion.div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
                  {galleryImages.map((img) => (
                    <motion.div
                      key={img.src}
                      {...fadeUp}
                      className="relative aspect-[4/3] rounded-xl overflow-hidden img-hover-pop shadow-lg"
                    >
                      <Image src={img.src} alt={img.alt} fill sizes="(max-width: 767px) 50vw, 33vw" className="object-cover" />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* ══════ EXPLORE MORE ══════ */}
              <div className="bg-light-gray rounded-2xl px-8 py-6 md:px-10 md:py-7 shadow-sm mb-0">
                <motion.div {...fadeUp} className="text-center mb-10">
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight">
                    Explore <span className="text-maroon">more</span>
                  </h2>
                </motion.div>
                <div className="grid md:grid-cols-2 gap-6">
                  {exploreLinks.map((link) => (
                    <motion.div key={link.href} {...fadeUp}>
                      <Link
                        href={link.href}
                        className="group bg-[#faf7f2] rounded-2xl shadow-sm px-7 py-5 flex items-center justify-between gap-4"
                      >
                        <span className="font-heading font-bold text-charcoal">
                          {link.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-maroon transition-transform group-hover:translate-x-1"
                        >
                          &rarr;
                        </span>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
