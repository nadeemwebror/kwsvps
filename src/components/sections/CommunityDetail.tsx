"use client";

import { motion } from "framer-motion";
import { Video as VideoIcon } from "lucide-react";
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
        <div className="absolute inset-0 bg-black/30" />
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
      <section className="bg-light-gray py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <motion.h2
            {...fadeUp}
            className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-4"
          >
            {section.heading}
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
            className="text-warm-gray leading-relaxed text-base md:text-lg mb-12"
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

          {/* Video placeholder */}
          <motion.div
            {...fadeUp}
            className="mt-14 aspect-video w-full rounded-2xl bg-charcoal flex flex-col items-center justify-center gap-2 text-white/50"
          >
            <VideoIcon size={40} className="opacity-70" />
            <span className="text-sm font-medium">Video Placeholder</span>
          </motion.div>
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
