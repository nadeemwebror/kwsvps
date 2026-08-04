"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import AdmissionCTA from "@/components/sections/AdmissionCTA";
import PhotoLightbox from "@/components/ui/PhotoLightbox";
import { medalMoments } from "@/lib/medal-moments";

/* One flat list behind the year groups, so the lightbox can run straight
   through every photograph rather than stopping at a year boundary. Each
   group carries where it starts in that list. */
const allImages = medalMoments.flatMap((group) =>
  group.images.map((src) => ({
    src,
    alt: `Achievement from ${group.year}`,
    caption: group.year,
  }))
);

const groups = medalMoments.map((group, g) => ({
  ...group,
  offset: medalMoments
    .slice(0, g)
    .reduce((n, prev) => n + prev.images.length, 0),
}));

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function MedalMomentsPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);


  return (
    <>
      {/* ══════ HEADER ══════ */}
      <section className="bg-light-gray pt-10 pb-8 md:pt-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div {...fadeUp}>
            <Link
              href="/awards"
              className="inline-flex items-center min-h-11 gap-2 text-warm-gray hover:text-maroon text-sm font-medium mb-5 transition-colors"
            >
              <ArrowLeft size={16} /> Back to Awards
            </Link>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
              The moments behind the{" "}
              <span className="text-maroon">medals</span>
            </h1>
            <p className="text-warm-gray text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              Every competition, ceremony and podium we have celebrated, year by
              year. Tap any photograph to see it full size.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ══════ YEAR GROUPS ══════ */}
      {groups.map((group, g) => (
        <section
          key={group.year}
          className={`py-10 md:py-12 ${
            g % 2 === 0 ? "bg-[#faf7f2]" : "bg-light-gray"
          }`}
        >
          <div className="max-w-7xl mx-auto px-6">
            <motion.div {...fadeUp} className="text-center mb-8">
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-charcoal tracking-tight">
                {group.year}
              </h2>
              <span className="mt-3 block mx-auto w-12 h-1 rounded-full bg-gradient-to-r from-maroon to-gold" />
            </motion.div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
              {group.images.map((src, i) => {
                const index = group.offset + i;
                return (
                  <motion.div
                    key={src}
                    initial={{ opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: (i % 4) * 0.04,
                      ease: "easeOut" as const,
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`View achievement photograph ${i + 1} from ${group.year}`}
                    onClick={() => setLightboxIndex(index)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setLightboxIndex(index);
                      }
                    }}
                    className="relative aspect-square rounded-xl overflow-hidden shadow-lg cursor-pointer group img-hover-pop"
                  >
                    <Image
                      src={src}
                      alt={`Achievement from ${group.year}`}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <PhotoLightbox
        photos={allImages}
        index={lightboxIndex}
        onIndexChange={setLightboxIndex}
      />

      <AdmissionCTA />
    </>
  );
}
