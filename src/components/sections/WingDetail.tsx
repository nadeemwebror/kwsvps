"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Video, Quote } from "lucide-react";
import { PROGRAMS, type Program } from "@/lib/programs";
import { REGISTRATION_URL, PENDING_MEDIA } from "@/lib/constants";
import HoverMediaCard from "@/components/ui/HoverMediaCard";
import ImageSlideshow from "@/components/ui/ImageSlideshow";
import Testimonials from "@/components/sections/Testimonials";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const mentorSlots = [1, 2, 3, 4];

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
  const otherPrograms = PROGRAMS.filter(
    (p) => p.slug !== program.slug && p.isHomeVisible !== false
  );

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
                <div
                  className={`mt-8 grid grid-cols-1 gap-6 max-w-4xl mx-auto ${
                    block.lists.length > 1 ? "sm:grid-cols-2" : ""
                  }`}
                >
                  {block.lists.map((list, listIndex) => (
                    <motion.div
                      key={list.title ?? listIndex}
                      {...fadeUp}
                      className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8"
                    >
                      {list.title && (
                        <h3 className="font-serif text-lg font-bold text-charcoal mb-4">
                          {list.title}
                        </h3>
                      )}
                      <ul className="space-y-3">
                        {list.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-warm-gray"
                          >
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-maroon shrink-0" />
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

      {/* ── Slideshow — captioned photos, placeholders until images are set ── */}
      {program.slideshow && (
        <section className="bg-light-gray pb-16 md:pb-20">
          <ImageSlideshow slides={program.slideshow} />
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

      {/* ── Explore our academics ── */}
      <section className="bg-light-gray py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.p
            {...fadeUp}
            className="text-warm-gray text-xs font-semibold uppercase tracking-[0.2em] mb-6"
          >
            Explore our academics
          </motion.p>
          <motion.div {...fadeUp} className="flex flex-wrap gap-x-8 gap-y-3">
            {otherPrograms.map((p) => (
              <Link
                key={p.slug}
                href={`/academics/${p.slug}`}
                className="text-maroon font-semibold text-lg hover:text-maroon-dark transition-colors"
              >
                {p.title}
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-light-gray py-16 md:pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 px-8 py-12 md:px-14 md:py-14 flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-12">
            <div className="flex-1">
              <h2 className="font-serif text-charcoal text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                Come and see the school for yourself.
              </h2>
              <p className="text-warm-gray text-base md:text-lg leading-relaxed">
                Admissions are open for Nursery to Class IX. Send an enquiry
                and our team replies within one working day.
              </p>
            </div>
            <div className="flex gap-4 flex-wrap shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-maroon text-white font-semibold px-8 py-4 rounded-full hover:bg-maroon-dark transition-all shadow-lg"
              >
                Admission enquiry
              </Link>
              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-charcoal text-white font-semibold px-8 py-4 rounded-full hover:bg-maroon transition-all shadow-lg"
              >
                Register now
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
