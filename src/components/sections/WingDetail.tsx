"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle, Video, Quote } from "lucide-react";
import type { Program } from "@/lib/programs";
import { REGISTRATION_URL, PENDING_MEDIA } from "@/lib/constants";
import HoverMediaCard from "@/components/ui/HoverMediaCard";
import Testimonials from "@/components/sections/Testimonials";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const mentorSlots = [1, 2, 3, 4];

export default function WingDetail({ program }: { program: Program }) {
  const shortName = program.title.replace(/\s*School$/i, "");

  return (
    <>
      {/* ── Hero with Title Overlay — swap in program.heroVideo when ready ── */}
      <section className="relative w-full h-[85vh] flex items-end">
        {program.heroVideo ? (
          <video
            className="absolute inset-0 w-full h-full object-cover"
            src={program.heroVideo}
            poster={program.heroImage}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <div className="absolute inset-0 bg-charcoal flex flex-col items-center justify-center gap-2 text-white/50">
            <Video size={40} className="opacity-70" />
            <span className="text-sm font-medium">Video Placeholder</span>
          </div>
        )}
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <Link
            href="/academics"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm font-medium mb-5 transition-colors"
          >
            <ArrowLeft size={16} /> Back to Academics
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            {program.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="text-white/90 text-lg md:text-2xl font-medium mt-3"
          >
            {program.tagline}
          </motion.p>
          {program.gradeRange && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block bg-maroon text-white font-semibold text-sm px-4 py-1.5 rounded-full mt-4"
            >
              {program.gradeRange}
            </motion.span>
          )}
        </div>
      </section>

      {/* ── What Makes Us Special ── */}
      <section className="bg-light-gray py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div {...fadeUp}>
            <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4 text-center">
              What Makes Our {shortName}{" "}
              <span className="text-maroon">Special?</span>
            </h2>
            <div className="w-16 h-1 bg-maroon rounded-full mb-8 mx-auto" />
            <p className="text-warm-gray leading-relaxed text-base md:text-lg mb-10 text-center">
              {program.intro}
            </p>
            <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
              {program.highlights.map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <CheckCircle size={18} className="text-maroon mt-0.5 shrink-0" />
                  <p className="text-charcoal text-sm">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Curriculum as hover tiles — hover reveals the description ── */}
      {program.curriculum && (
        <section className="bg-light-gray py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-6">
            <motion.h2
              {...fadeUp}
              className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-4"
            >
              Life in the <span className="text-maroon">{shortName}</span>
            </motion.h2>
            <motion.p
              {...fadeUp}
              className="text-warm-gray text-center max-w-2xl mx-auto mb-12"
            >
              Hover over each card to learn more. Photos coming soon.
            </motion.p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {program.curriculum.map((item, i) => (
                <HoverMediaCard
                  key={item.title}
                  title={item.title}
                  description={item.description}
                  image={item.image}
                  index={i}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Message from the Head ── */}
      <section className="bg-light-gray py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <motion.h2
            {...fadeUp}
            className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-12"
          >
            Message from the <span className="text-maroon">Head</span>
          </motion.h2>
          <motion.div
            {...fadeUp}
            className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-12 flex flex-col md:flex-row gap-10 items-center"
          >
            <div className="w-48 shrink-0">
              {PENDING_MEDIA.wings.headPortraits[program.slug] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={PENDING_MEDIA.wings.headPortraits[program.slug]}
                  alt={`Head of ${program.title}`}
                  className="aspect-[3/4] w-full object-cover rounded-2xl shadow-md"
                />
              ) : (
                <div className="aspect-[3/4] w-full border-2 border-dashed border-warm-gray/40 bg-light-gray rounded-2xl flex flex-col items-center justify-center gap-2 text-warm-gray/80">
                  <span className="text-xs font-medium">Image Placeholder</span>
                </div>
              )}
            </div>
            <div className="flex-1">
              <Quote size={32} className="text-maroon/30 mb-4" />
              <p className="text-warm-gray leading-relaxed italic mb-6">
                Add a message from the Head of the {program.title} here — their
                vision for this stage of learning, what families can expect,
                and what makes these years matter.
              </p>
              <p className="font-serif text-lg font-bold text-charcoal">
                Name of the Head
              </p>
              <p className="text-warm-gray text-sm">
                Head of {program.title}, Khaitan World School
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Mentors ── */}
      <section className="bg-light-gray py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            {...fadeUp}
            className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-4"
          >
            Mentors Who Nurture <span className="text-maroon">With Heart</span>
          </motion.h2>
          <motion.p
            {...fadeUp}
            className="text-warm-gray text-center max-w-2xl mx-auto mb-12"
          >
            Meet the educators who guide our {shortName.toLowerCase()} learners
            every day.
          </motion.p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mentorSlots.map((n) => (
              <motion.div
                key={n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: n * 0.08, ease: "easeOut" as const }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center"
              >
                <div className="aspect-square w-32 mx-auto mb-5 rounded-full border-2 border-dashed border-warm-gray/40 bg-light-gray flex items-center justify-center text-warm-gray/80">
                  <span className="text-[10px] font-medium px-2">
                    Image Placeholder
                  </span>
                </div>
                <p className="font-serif font-bold text-charcoal">
                  Educator Name
                </p>
                <p className="text-maroon text-xs font-semibold uppercase tracking-wide mb-3">
                  Designation / Subject
                </p>
                <p className="text-warm-gray text-sm leading-relaxed italic">
                  Add a short quote from this educator about teaching and
                  learning at KWS.
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Community Voices — the home page "Voices of Trust" ── */}
      <Testimonials />

      {/* ── CTA ── */}
      <section className="bg-light-gray py-16 md:pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="py-16 bg-gradient-to-r from-maroon to-maroon-dark text-white text-center rounded-2xl px-8">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Ready to Begin?
            </h2>
            <p className="text-white/80 mb-8 text-lg">
              Schedule a campus visit and experience the {program.title}{" "}
              firsthand.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-maroon font-semibold px-8 py-4 rounded-full hover:bg-light-gray transition-all shadow-lg"
              >
                Register Now
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-maroon text-white font-semibold px-8 py-4 rounded-full hover:bg-white hover:text-maroon transition-all shadow-lg"
              >
                Schedule a Visit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
