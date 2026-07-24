"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle, Video } from "lucide-react";
import { type Program } from "@/lib/programs";
import HoverMediaCard from "@/components/ui/HoverMediaCard";
import ImageSlideshow from "@/components/ui/ImageSlideshow";
import NewsCorner from "@/components/sections/NewsCorner";
import UpcomingEvents from "@/components/sections/UpcomingEvents";
import Testimonials from "@/components/sections/Testimonials";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

/** Shown when a wing has no named mentors yet — four blank cards. */
const MENTOR_PLACEHOLDERS: NonNullable<Program["mentors"]> = Array.from(
  { length: 4 },
  () => ({ name: "", designation: "" })
);

function accentLastWord(text: string) {
  const words = text.split(" ");
  return (
    <>
      {words.slice(0, -1).join(" ")}{" "}
      <span className="text-maroon">{words.at(-1)}</span>
    </>
  );
}

export default function WingDetail({ program }: { program: Program }) {
  const shortName = program.title.replace(/\s*School$/i, "");
  const mentors = program.mentors ?? MENTOR_PLACEHOLDERS;

  return (
    <>
      {/* ── Hero with Title Overlay — swap in program.heroVideo when ready ── */}
      <section className="relative w-full h-[calc(100vh-88px)] flex items-end">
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
          {program.classRange && (
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
              className="inline-block mt-4 rounded-full bg-maroon/15 border border-white/40 backdrop-blur-[1px] px-5 py-1.5 text-white text-sm font-semibold"
            >
              {program.classRange}
            </motion.span>
          )}
        </div>
      </section>

      {/* ── Wing content blocks — replaces the intro section when set ── */}
      {program.wingBlocks ? (
        program.wingBlocks.map((block, blockIndex) => (
          <section
            key={block.heading ?? blockIndex}
            className={`bg-light-gray ${blockIndex === 0 ? "pt-16 md:pt-20" : "pt-12 md:pt-14"} ${
              blockIndex === program.wingBlocks!.length - 1
                ? "pb-16 md:pb-20"
                : "pb-4"
            }`}
          >
            <div className="max-w-7xl mx-auto px-6">
              {block.heading && (
                <motion.div {...fadeUp} className="text-center mb-8">
                  <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4">
                    {accentLastWord(block.heading)}
                  </h2>
                  <div className="w-16 h-1 bg-maroon rounded-full mx-auto" />
                  {block.subheading && (
                    <p className="text-warm-gray max-w-2xl mx-auto mt-4">
                      {block.subheading}
                    </p>
                  )}
                </motion.div>
              )}
              {block.paragraphs && (
                <motion.div {...fadeUp} className="max-w-4xl mx-auto space-y-5">
                  {block.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 40)}
                      className="text-warm-gray leading-relaxed text-base md:text-lg text-center"
                    >
                      {paragraph}
                    </p>
                  ))}
                </motion.div>
              )}
              {block.lists && (
                <div className="mt-8 max-w-4xl mx-auto space-y-10 md:space-y-12">
                  {block.lists.map((list, listIndex) => (
                    <motion.div key={list.title ?? listIndex} {...fadeUp}>
                      {list.title && (
                        <h3 className="font-serif text-charcoal text-2xl md:text-[1.9rem] font-bold tracking-tight mb-5">
                          {list.title}
                        </h3>
                      )}
                      <ul className="rounded-2xl border border-charcoal/12 p-6 md:p-8 grid sm:grid-cols-2 gap-x-8 gap-y-5">
                        {list.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-warm-gray"
                          >
                            <CheckCircle
                              size={20}
                              className="text-maroon mt-0.5 shrink-0"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              )}
              {block.features && (
                <div className="mt-10 space-y-10 md:space-y-14">
                  {block.features.map((feature, featureIndex) => (
                    <motion.div
                      key={feature.title}
                      {...fadeUp}
                      className={`flex flex-col md:flex-row gap-8 md:gap-12 items-center ${
                        featureIndex % 2 === 1 ? "md:flex-row-reverse" : ""
                      }`}
                    >
                      <div className="w-full md:w-2/5 shrink-0">
                        {feature.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={feature.image}
                            alt={feature.title}
                            className="aspect-[4/3] w-full object-cover rounded-2xl shadow-md"
                          />
                        ) : (
                          <div className="aspect-[4/3] w-full border-2 border-dashed border-warm-gray/40 bg-white rounded-2xl flex items-center justify-center text-warm-gray/80">
                            <span className="text-xs font-medium">
                              Image Placeholder
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-heading text-charcoal text-2xl font-bold tracking-tight mb-3">
                          {accentLastWord(feature.title)}
                        </h3>
                        <p className="text-warm-gray leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
              {block.tiles && (
                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {block.tiles.map((tile, tileIndex) => (
                    <HoverMediaCard
                      key={tile.title}
                      title={tile.title}
                      description={tile.description}
                      image={tile.image}
                      index={tileIndex}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        ))
      ) : (
        <section className="bg-light-gray py-16 md:py-20">
          <div className="max-w-4xl mx-auto px-6">
            <motion.div {...fadeUp}>
              <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4 text-center">
                {accentLastWord(
                  program.introHeading ?? `What Makes Our ${shortName} Special?`
                )}
              </h2>
              <div className="w-16 h-1 bg-maroon rounded-full mb-8 mx-auto" />
              <p className="text-warm-gray leading-relaxed text-base md:text-lg text-center">
                {program.intro}
              </p>
            </motion.div>
          </div>
        </section>
      )}

      {/* ── Curriculum as hover tiles — hover reveals the description ── */}
      {program.curriculum && (
        <section className="bg-light-gray py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-6">
            <motion.h2
              {...fadeUp}
              className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-4"
            >
              {program.learningHeading ? (
                accentLastWord(program.learningHeading)
              ) : (
                <>
                  Life in the <span className="text-maroon">{shortName}</span>
                </>
              )}
            </motion.h2>
            <motion.p
              {...fadeUp}
              className="text-warm-gray text-center max-w-2xl mx-auto mb-12"
            >
              {program.learningSubtitle ??
                "Hover over each card to learn more. Photos coming soon."}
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

      {/* ── Mentors ── */}
      <section className="bg-light-gray py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            {...fadeUp}
            className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-4"
          >
            {accentLastWord(
              program.mentorsHeading ?? "Mentors Who Nurture With Heart"
            )}
          </motion.h2>
          <motion.p
            {...fadeUp}
            className="text-warm-gray text-center max-w-2xl mx-auto mb-12"
          >
            {program.mentorsSubtitle ??
              `Meet the educators who guide our ${shortName.toLowerCase()} learners every day.`}
          </motion.p>
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 gap-6 ${
              mentors.length > 2 ? "lg:grid-cols-4" : "max-w-3xl mx-auto"
            }`}
          >
            {mentors.map((mentor, i) => (
              <motion.div
                key={mentor.name || i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" as const }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center"
              >
                <div className="aspect-square w-32 mx-auto mb-5 rounded-full overflow-hidden border-2 border-dashed border-warm-gray/40 bg-light-gray flex items-center justify-center text-warm-gray/80">
                  {mentor.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={mentor.image}
                      alt={mentor.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-[10px] font-medium px-2">
                      Image Placeholder
                    </span>
                  )}
                </div>
                <p className="font-serif font-bold text-charcoal">
                  {mentor.name || "Educator Name"}
                </p>
                <p className="text-maroon text-xs font-semibold uppercase tracking-wide mb-3">
                  {mentor.designation || "Designation / Subject"}
                </p>
                {mentor.quote && (
                  <p className="text-warm-gray text-sm leading-relaxed italic">
                    {mentor.quote}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Slideshow — captioned photos, placeholders until images are set ── */}
      {program.slideshow && (
        <section className="bg-light-gray pb-16 md:pb-20">
          <ImageSlideshow slides={program.slideshow} />
        </section>
      )}

      <NewsCorner />

      <UpcomingEvents />

      {/* ── Community Voices — the home page "Voices of Trust" ── */}
      <Testimonials tabs={["Parents"]} />

    </>
  );
}
