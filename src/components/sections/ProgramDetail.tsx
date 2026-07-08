"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, CheckCircle, X, Video as VideoIcon } from "lucide-react";
import type { Program } from "@/lib/programs";
import { REGISTRATION_URL } from "@/lib/constants";
import HoverMediaCard from "@/components/ui/HoverMediaCard";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function ProgramDetail({ program }: { program: Program }) {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <>
      {/* Hero with Title Overlay — swap in program.heroVideo when ready */}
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
            <VideoIcon size={40} className="opacity-70" />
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
        </div>
      </section>

      {/* Intro + content */}
      <section className="bg-light-gray py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-6">
          <motion.p
            {...fadeUp}
            className="text-charcoal text-lg md:text-xl leading-relaxed mb-14"
          >
            {program.intro}
          </motion.p>

          <div className="space-y-12">
            {program.sections.map((block, i) => (
              <motion.div
                key={block.heading}
                {...fadeUp}
                transition={{ duration: 0.6, delay: i * 0.05, ease: "easeOut" as const }}
              >
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-charcoal mb-3">
                  {block.heading}
                </h2>
                <p className="text-warm-gray leading-relaxed text-base md:text-lg">
                  {block.body}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Highlights */}
          <motion.div {...fadeUp} className="mt-14 bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h3 className="font-heading text-xl font-bold text-charcoal mb-6">
              Program Highlights
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {program.highlights.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-maroon mt-0.5 shrink-0" />
                  <p className="text-charcoal">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Explore tiles — hover reveals each area's description */}
      {program.mediaCards && (
        <section className="bg-white py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-6">
            <motion.h2
              {...fadeUp}
              className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight text-center mb-4"
            >
              Explore {program.title.split(" ")[0]}{" "}
              <span className="text-maroon">at KWS</span>
            </motion.h2>
            <motion.p
              {...fadeUp}
              className="text-warm-gray text-center max-w-2xl mx-auto mb-12"
            >
              Hover over each card to learn more. Photos coming soon.
            </motion.p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {program.mediaCards.map((item, i) => (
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

      {/* Gallery */}
      <section className="bg-light-gray py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            {...fadeUp}
            className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight text-center mb-12"
          >
            {program.title} <span className="text-maroon">Gallery</span>
          </motion.h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {program.gallery.map((src, i) => (
              <motion.button
                key={src + i}
                type="button"
                onClick={() => setLightbox(src)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: "easeOut" as const }}
                className="group relative rounded-xl overflow-hidden h-44 md:h-60 shadow-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-maroon"
                aria-label={`View ${program.title} image ${i + 1}`}
              >
                <Image
                  src={src}
                  alt={`${program.title} ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-light-gray pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="py-16 bg-gradient-to-r from-maroon to-maroon-dark text-white text-center rounded-2xl px-8">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Discover More at Khaitan World School
            </h2>
            <p className="text-white/80 mb-8 text-lg">
              Schedule a campus visit and experience our {program.title.toLowerCase()} firsthand.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-maroon font-semibold px-8 py-4 rounded-full hover:bg-gray-100 transition-all shadow-lg"
              >
                Register Now
              </a>
              <Link
                href="/academics"
                className="inline-flex items-center gap-2 bg-maroon text-white font-semibold px-8 py-4 rounded-full hover:bg-white hover:text-maroon transition-all shadow-lg"
              >
                Explore More Programs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="absolute top-5 right-5 text-white/80 hover:text-white"
              aria-label="Close image"
            >
              <X size={32} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl aspect-[4/3]"
            >
              <Image
                src={lightbox}
                alt={program.title}
                fill
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
