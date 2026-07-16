"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FileText, Download } from "lucide-react";
import AdmissionCTA from "@/components/sections/AdmissionCTA";

/* ── Monthly newsletters (PDFs to be supplied — drop into public/newsletters/) ── */
const monthlyEditions = [
  {
    edition: "October 2025",
    cover: "/assets/christmas1.jpg",
    pdfUrl: "#",
  },
  {
    edition: "July 2025",
    cover: "/assets/openday7.jpg",
    pdfUrl: "#",
  },
  {
    edition: "April 2025",
    cover: "/assets/dance.jpg",
    pdfUrl: "#",
  },
  {
    edition: "January 2025",
    cover: "/assets/creativenew.jpg",
    pdfUrl: "#",
  },
];

/* ── Weekly bulletins by grade band ── */
const weeklyBulletins = [
  {
    band: "Pre-Primary",
    desc: "Weekly glimpses of play-based learning, circle time, and early literacy adventures.",
  },
  {
    band: "Primary (Grades I–V)",
    desc: "Classroom round-ups, project showcases, and upcoming learning milestones.",
  },
  {
    band: "Middle School (Grades VI–VIII)",
    desc: "Subject bulletins, club updates, and assessments at a glance.",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function NewslettersPage() {
  return (
    <>
      {/* ══════ HERO ══════ */}
      <section className="relative w-full h-[calc(100vh-88px)] flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/assets/learning_studios.jpg)" }}
          role="img"
          aria-label="Newsletters from Khaitan World School"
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
            Campus Life, Delivered
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Newsletters
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            Our newsletters keep families close to the life of the school —
            from monthly round-ups of milestones to weekly grade-level
            bulletins.
          </motion.p>
        </div>
      </section>

      {/* ══════ BUZZ@KWS MONTHLY ══════ */}
      <section className="py-20 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-14">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
              Buzz<span className="text-maroon">@KWS</span> Monthly
            </h2>
            <p className="text-warm-gray text-lg max-w-2xl mx-auto">
              Our monthly edition celebrating milestones across sports,
              culture, and academics.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {monthlyEditions.map((edition) => (
              <motion.a
                key={edition.edition}
                {...fadeUp}
                href={edition.pdfUrl}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden block"
              >
                <div className="relative aspect-[3/4] img-hover-pop">
                  <Image
                    src={edition.cover}
                    alt={`Buzz@KWS ${edition.edition} cover`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold tracking-widest uppercase text-maroon">
                      Buzz@KWS
                    </p>
                    <h3 className="font-heading text-lg font-bold text-charcoal">
                      {edition.edition}
                    </h3>
                  </div>
                  <Download
                    size={20}
                    className="text-warm-gray group-hover:text-maroon transition-colors"
                  />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ WEEKLY BULLETINS ══════ */}
      <section className="py-20 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-14">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
              Weekly <span className="text-maroon">Bulletins</span>
            </h2>
            <p className="text-warm-gray text-lg max-w-2xl mx-auto">
              Grade-level updates shared with families every week.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {weeklyBulletins.map((bulletin) => (
              <motion.div
                key={bulletin.band}
                {...fadeUp}
                className="bg-white rounded-2xl shadow-lg p-8"
              >
                <div className="w-12 h-12 rounded-full bg-maroon/10 flex items-center justify-center mb-5">
                  <FileText size={22} className="text-maroon" />
                </div>
                <h3 className="font-heading text-xl font-bold text-charcoal mb-3">
                  {bulletin.band}
                </h3>
                <p className="text-warm-gray text-[16px] leading-relaxed">
                  {bulletin.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.p {...fadeUp} className="text-center text-warm-gray text-[15px] mt-12">
            Newsletter archives are shared with enrolled families. New editions
            will be published here as they are released.
          </motion.p>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
