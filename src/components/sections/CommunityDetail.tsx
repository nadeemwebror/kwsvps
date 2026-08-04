"use client";

import { motion } from "framer-motion";
import ImageSlideshow from "@/components/ui/ImageSlideshow";
import SplitSlideshow from "@/components/ui/SplitSlideshow";
import type { CommunitySection } from "@/lib/community";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

/**
 * Shared layout for the three Our Community pages — Mentor Empowerment,
 * Parents as Partners and Didi's and Bhaiyas.
 */
export default function CommunityDetail({
  section,
}: {
  section: CommunitySection;
}) {
  // House style: the closing word of a heading carries in maroon.
  const headingWords = section.heading.trim().split(" ");
  const headingLast = headingWords.pop() ?? "";
  const headingStart = headingWords.join(" ");

  return (
    <>
      {/* Hero */}
      <section className="relative w-full h-[calc(100vh-88px)] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${section.heroImage})` }}
          role="img"
          aria-label={`${section.title} — Khaitan World School`}
        />
        <div className="absolute inset-0 bg-black/8" />
        {/* Bottom scrim — the hero titles sit on the photo, and the brighter
            banners washed the white text out without it */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/65 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white/80 text-xs md:text-sm font-bold tracking-[0.3em] uppercase"
          >
            Our Community
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight mt-3"
          >
            {section.title}
          </motion.h1>
        </div>
      </section>

      {/* Content */}
      <section className="bg-light-gray py-10 md:py-12">
        <div className="max-w-5xl mx-auto px-6">
          <motion.h2
            {...fadeUp}
            className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-4"
          >
            {headingStart && `${headingStart} `}
            <span className="text-maroon">{headingLast}</span>
          </motion.h2>
          {section.subheading && (
            <motion.p
              {...fadeUp}
              className="text-maroon font-semibold text-center text-lg mb-8"
            >
              {section.subheading}
            </motion.p>
          )}
          <motion.p
            {...fadeUp}
            /* Justified, but never hyphenated — breaking words mid-syllable
               reads worse here than the wider word gaps justification leaves. */
            className="text-warm-gray leading-relaxed text-base md:text-lg mb-8 text-justify hyphens-none"
          >
            {section.intro}
          </motion.p>

          <div className="space-y-10">
            {section.blocks.map((block) => (
              <motion.div key={block.title} {...fadeUp}>
                <h3 className="font-heading text-charcoal text-xl md:text-2xl font-bold mb-3">
                  {block.title}
                </h3>
                <p className="text-warm-gray leading-relaxed">{block.body}</p>
              </motion.div>
            ))}
          </div>

          {/* Film — sections without one simply don't show a player. */}
          {section.video && (
            <motion.video
              {...fadeUp}
              className="mt-14 aspect-video w-full rounded-2xl bg-charcoal object-cover"
              src={section.video}
              poster={section.videoPoster}
              controls
              playsInline
              preload="metadata"
            />
          )}
        </div>

        {/* Carousel — five slides, placeholders until photos are set.
            Mentor Empowerment uses the full-width split design. */}
        <div className="mt-14">
          {section.slug === "mentor-empowerment" ? (
            <SplitSlideshow slides={section.slides} />
          ) : (
            <ImageSlideshow slides={section.slides} />
          )}
        </div>
      </section>
    </>
  );
}
