"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, CheckCircle, Quote, X, Video as VideoIcon } from "lucide-react";
import type { Program } from "@/lib/programs";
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

export default function ProgramDetail({ program }: { program: Program }) {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <>
      {/* Hero with Title Overlay — swap in program.heroVideo when ready */}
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

      {/* Intro + content */}
      <section className="bg-light-gray py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-6">
          {program.introHeading ? (
            <motion.div {...fadeUp}>
              <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-6 text-center">
                {accentLastWord(program.introHeading)}
              </h2>
              {program.tagline && (
                <p className="font-bold text-charcoal text-lg text-center mb-6">
                  {program.tagline}
                </p>
              )}
              <div className="space-y-5">
                {program.intro.split("\n\n").map((para) => (
                  <p
                    key={para.slice(0, 32)}
                    className="text-warm-gray leading-relaxed text-base md:text-lg text-center whitespace-pre-line"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div {...fadeUp} className="space-y-5">
              {program.intro.split("\n\n").map((para) => (
                <p
                  key={para.slice(0, 32)}
                  className="text-charcoal text-lg md:text-xl leading-relaxed whitespace-pre-line"
                >
                  {para}
                </p>
              ))}
            </motion.div>
          )}

          {program.sections.length > 0 && (
            <div className="space-y-12 mt-14">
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
          )}

          {/* Highlights */}
          {program.highlights.length > 0 && (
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
          )}
        </div>
      </section>

      {/* Slideshow — captioned photos, placeholders until images are set */}
      {program.slideshow && (
        <section className="bg-light-gray py-16 md:py-20">
          <ImageSlideshow slides={program.slideshow} />
        </section>
      )}

      {/* Explore tiles — hover reveals each area's description */}
      {program.mediaCards && (
        <section className="bg-white py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-6">
            <motion.h2
              {...fadeUp}
              className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight text-center mb-4"
            >
              {program.learningHeading ? (
                accentLastWord(program.learningHeading)
              ) : (
                <>
                  Explore {program.title.split(" ")[0]}{" "}
                  <span className="text-maroon">at KWS</span>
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

      {/* Leaders Speak — placeholder portrait and message until provided */}
      {program.leadersHeading && (
        <section className="bg-light-gray py-16 md:py-20">
          <div className="max-w-5xl mx-auto px-6">
            <motion.h2
              {...fadeUp}
              className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-12"
            >
              {accentLastWord(program.leadersHeading)}
            </motion.h2>
            <motion.div
              {...fadeUp}
              className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-12 flex flex-col md:flex-row gap-10 items-center"
            >
              <div className="w-48 shrink-0">
                {program.leader?.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={program.leader.image}
                    alt={program.leader.name}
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
                {program.leader ? (
                  <>
                    <div className="space-y-4 mb-6">
                      {program.leader.message.split("\n\n").map((para) => (
                        <p
                          key={para.slice(0, 32)}
                          className="text-warm-gray leading-relaxed italic"
                        >
                          {para}
                        </p>
                      ))}
                    </div>
                    <p className="font-serif text-lg font-bold text-charcoal">
                      {program.leader.name}
                    </p>
                    <p className="text-warm-gray text-sm">
                      {program.leader.designation},{" "}
                      {program.leader.organisation ?? "Khaitan World School"}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-warm-gray leading-relaxed italic mb-6">
                      Add a message from the Head of {program.title} here — their
                      vision for the program, what students experience, and why it
                      matters.
                    </p>
                    <p className="font-serif text-lg font-bold text-charcoal">
                      Name of the Head
                    </p>
                    <p className="text-warm-gray text-sm">
                      Head of {program.title}, Khaitan World School
                    </p>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Mentors */}
      {program.mentorsHeading && (
        <section className="bg-light-gray py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-6">
            <motion.h2
              {...fadeUp}
              className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-4"
            >
              {accentLastWord(program.mentorsHeading)}
            </motion.h2>
            <motion.p
              {...fadeUp}
              className="text-warm-gray text-center max-w-2xl mx-auto mb-12"
            >
              {program.mentorsSubtitle ??
                `Meet the educators who guide our ${program.title.toLowerCase()} learners every day.`}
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
      )}

      {/* What Students Gain */}
      {program.gains && (
        <section className="bg-white py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-6">
            <motion.h2
              {...fadeUp}
              className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight text-center mb-4"
            >
              {accentLastWord(program.gainsHeading ?? "What Students Gain")}
            </motion.h2>
            {program.gainsSubtitle && (
              <motion.p
                {...fadeUp}
                className="text-warm-gray text-center max-w-2xl mx-auto mb-12"
              >
                {program.gainsSubtitle}
              </motion.p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {program.gains.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" as const }}
                  className="bg-light-gray rounded-2xl p-6 text-center"
                >
                  {item.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.image}
                      alt=""
                      aria-hidden="true"
                      className="w-16 h-16 mx-auto mb-4 object-contain"
                    />
                  )}
                  <h3 className="font-heading font-bold text-charcoal mb-3">
                    {item.title}
                  </h3>
                  <p className="text-warm-gray text-sm leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Gallery carousel — five slides, placeholders until photos are set */}
      {program.gallerySlides && program.gallerySlides.length > 0 && (
        <section className="bg-light-gray py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-6 mb-10">
            <motion.h2
              {...fadeUp}
              className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight text-center"
            >
              {program.title} <span className="text-maroon">Gallery</span>
            </motion.h2>
          </div>
          <ImageSlideshow slides={program.gallerySlides} />
        </section>
      )}

      {/* Gallery */}
      {program.gallery.length > 0 && (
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
      )}

      {/* Community Voices */}
      {program.showTestimonials && <Testimonials tabs={["Students"]} />}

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
