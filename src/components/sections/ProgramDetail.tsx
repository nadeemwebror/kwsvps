"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, X, Video as VideoIcon } from "lucide-react";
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

function accentLastWord(text: string) {
  const words = text.split(" ");
  return (
    <>
      {words.slice(0, -1).join(" ")}{" "}
      <span className="text-maroon">{words.at(-1)}</span>
    </>
  );
}

const CREAM = "bg-[#faf7f2]";
const BEIGE = "bg-light-gray";

export default function ProgramDetail({ program }: { program: Program }) {
  const [lightbox, setLightbox] = useState<string | null>(null);

  // Bands alternate cream/beige like the home page. Which sections render is
  // data-driven, so tones are assigned backwards from the end: the last band
  // has to contrast with whatever follows it — the beige Testimonials strip
  // when it renders, otherwise the cream Explore strip from the site layout.
  const bands = [
    "intro",
    program.slideshow && "slideshow",
    program.mediaCards && "mediaCards",
    program.gains && "gains",
    program.gallerySlides?.length ? "gallerySlides" : null,
    program.gallery.length > 0 ? "gallery" : null,
  ].filter(Boolean) as string[];

  const lastIsCream = Boolean(program.showTestimonials);
  const bandTone = (name: string) => {
    const fromEnd = bands.length - 1 - bands.indexOf(name);
    return (fromEnd % 2 === 0) === lastIsCream ? CREAM : BEIGE;
  };
  /** Cards sit on the opposite tone to their band, so they always read. */
  const cardTone = (name: string) => (bandTone(name) === CREAM ? BEIGE : CREAM);

  /** A photo hero needs a deeper scrim than a film to keep the title legible. */
  const photoHero = !program.heroVideo && Boolean(program.heroBanner);

  return (
    <>
      {/* Hero with Title Overlay — swap in program.heroVideo when ready */}
      <section className="relative w-full h-hero flex items-end">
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
        ) : program.heroBanner ? (
          /* no film yet — this programme has a banner photo to stand in */
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${program.heroBanner}')` }}
            role="img"
            aria-label={`${program.title} — Khaitan World School`}
          />
        ) : (
          <div className="absolute inset-0 bg-charcoal flex flex-col items-center justify-center gap-2 text-white/50">
            <VideoIcon size={40} className="opacity-70" />
            <span className="text-sm font-medium">Video Placeholder</span>
          </div>
        )}
        {photoHero ? (
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.38) 55%, rgba(0,0,0,0.72) 100%)",
            }}
          />
        ) : (
          <div className="absolute inset-0 bg-black/8" />
        )}
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className={`text-white font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight ${
              photoHero ? "drop-shadow-lg" : ""
            }`}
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
      <section className={`${bandTone("intro")} py-10 md:py-12`}>
        <div className="max-w-4xl mx-auto px-6">
          {program.introHeading ? (
            <motion.div {...fadeUp}>
              <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-6 text-center">
                {accentLastWord(program.introHeading)}
              </h2>
              {program.tagline && program.tagline !== program.introHeading && (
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
            <motion.div {...fadeUp} className={`mt-14 ${cardTone("intro")} rounded-2xl shadow-sm border border-gray-100 px-8 py-6`}>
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
        <section className={`${bandTone("slideshow")} py-10 md:py-12`}>
          <ImageSlideshow slides={program.slideshow} />
        </section>
      )}

      {/* Explore tiles — hover reveals each area's description */}
      {program.mediaCards && (
        <section className={`${bandTone("mediaCards")} py-10 md:py-12`}>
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
              className="text-warm-gray text-center max-w-2xl mx-auto mb-8"
            >
              {/* {program.learningSubtitle ??
                "Hover over each card to learn more. Photos coming soon."} */}
            </motion.p>
            {/* flex-wrap rather than a grid so an incomplete last row stays
                centred instead of hanging left */}
            <div className="flex flex-wrap justify-center gap-6">
              {program.mediaCards.map((item, i) => (
                <div
                  key={item.title}
                  className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                >
                  <HoverMediaCard
                    title={item.title}
                    description={item.description}
                    image={item.image}
                    index={i}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* What Students Gain */}
      {program.gains && (
        <section className={`${bandTone("gains")} py-10 md:py-12`}>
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
                className="text-warm-gray text-center max-w-2xl mx-auto mb-8"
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
                  className={`${cardTone("gains")} rounded-2xl px-6 py-4 text-center`}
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
        <section className={`${bandTone("gallerySlides")} py-10 md:py-12`}>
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
        <section className={`${bandTone("gallery")} py-10 md:py-12`}>
          <div className="max-w-7xl mx-auto px-6">
            <motion.h2
              {...fadeUp}
              className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight text-center mb-8"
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
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                </motion.button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Community Voices — only where the programme has voices of its own.
          Falling back to the shared list would put a dance quote on the
          Visual Arts page, which reads as a subject with nothing to say. */}
      {program.showTestimonials && program.studentVoices && (
        <Testimonials tabs={["Students"]} students={program.studentVoices} />
      )}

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
                sizes="(max-width: 895px) 100vw, 896px"
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
