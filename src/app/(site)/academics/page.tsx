"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { ImagePlus } from "lucide-react";
import { PENDING_MEDIA } from "@/lib/constants";
import {
  WINGS_PROGRAMS,
  PROGRAM_SECTIONS,
  PLACEHOLDER_IMAGE,
  WING_HOVER_CONTENT,
} from "@/lib/programs";

/* Visual Arts, Performing Arts, Technology & Innovation, Sports, Well-being
   and Inclusion now live on their own pages and are linked directly from the
   menu, so they are not repeated here. */
const HIDDEN_SECTION_SLUGS = [
  "visual-arts",
  "performing-arts",
  "digital-literacy",
  "sports",
  "special-education",
  "inclusion",
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d="m5 13 4 4L19 7" />
    </svg>
  );
}

function accentLastWord(text: string) {
  const words = text.split(" ");
  return (
    <>
      {words.slice(0, -1).join(" ")}{" "}
      <span className="text-maroon">{words.at(-1)}</span>
    </>
  );
}

export default function AcademicsPage() {
  return (
    <>
      {/* Hero with Title Overlay — placeholder until PENDING_MEDIA.academics.heroImage is set */}
      <section className="relative w-full h-hero flex items-end">
        {PENDING_MEDIA.academics.heroImage ? (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('${PENDING_MEDIA.academics.heroImage}')`,
            }}
          />
        ) : (
          <div className="absolute inset-0 bg-charcoal flex flex-col items-center justify-center gap-2 text-white/50">
            <ImagePlus size={40} className="opacity-70" />
            <span className="text-sm font-medium">Image Placeholder</span>
          </div>
        )}
        <div className="absolute inset-0 bg-black/8" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Learning Programmes
          </motion.h1>
        </div>
      </section>

      {/* Sidebar + Content Layout */}
      <section className="bg-light-gray py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-10">
            {/* Content */}
            <div className="flex-1 min-w-0">
              {/* Learning Programmes */}
              <div
                id="wings-of-learning"
                className="bg-[#faf7f2] rounded-2xl px-8 py-6 md:px-10 md:py-7 shadow-sm mb-8 scroll-mt-24"
              >
                <div className="text-center">
                  <motion.h2
                    {...fadeUp}
                    className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4"
                  >
                    Learning <span className="text-maroon">Programmes</span>
                  </motion.h2>
                  <motion.p
                    {...fadeUp}
                    transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
                    className="text-warm-gray text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-8"
                  >
                    Learning unfolds through three key stages — Foundation,
                    Junior, and Senior — each thoughtfully designed to
                    nurture growth appropriate to every age and stage of development.
                  </motion.p>
                </div>

                <div className="flex flex-col lg:flex-row gap-6">
                  {WINGS_PROGRAMS.map((card, i) => (
                    <motion.div
                      key={card.slug}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: i * 0.1,
                        duration: 0.5,
                        ease: "easeOut" as const,
                      }}
                      className="group lg:flex-1 lg:hover:flex-[2.5] transition-all duration-500 ease-out min-w-0"
                    >
                      {/* Below lg the card is image + a readable body; from lg
                          it collapses back to the bare image the hover state
                          acts on, so every hover-driven class here is lg-gated
                          (touch browsers latch :hover on tap and would
                          otherwise leave the title strip faded out). */}
                      <Link
                        href={`/academics/${card.slug}`}
                        className="relative flex h-full flex-col rounded-2xl overflow-hidden shadow-lg lg:group-hover:shadow-2xl transition-shadow duration-300 bg-white border border-charcoal/10 lg:bg-transparent lg:border-0"
                        aria-label={`View ${card.title} details`}
                      >
                        <div className="relative h-52 sm:h-60 lg:h-72">
                          <Image
                            src={card.heroImage}
                            alt={card.title}
                            fill
                            sizes="(max-width: 1023px) 100vw, 33vw"
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent transition-opacity duration-500 lg:group-hover:opacity-0" />
                          <div className="absolute bottom-0 left-0 right-0 px-5 py-4 text-center transition-opacity duration-300 lg:group-hover:opacity-0">
                            <h3 className="font-heading text-white text-lg font-semibold drop-shadow-lg">
                              {card.title}
                            </h3>
                          </div>
                        </div>

                        {/* Touch/small-screen body — the hover copy, always
                            visible */}
                        <div className="flex flex-1 flex-col px-5 py-4 lg:hidden">
                          <p className="text-warm-gray text-[0.95rem] leading-[1.6]">
                            {WING_HOVER_CONTENT[card.slug]?.description ??
                              card.cardDescription}
                          </p>
                          {WING_HOVER_CONTENT[card.slug] && (
                            <ul className="mt-3 space-y-1.5">
                              {WING_HOVER_CONTENT[card.slug].points.map((point) => (
                                <li
                                  key={point}
                                  className="flex items-center gap-2 text-charcoal/80 text-[0.9rem]"
                                >
                                  <CheckIcon className="text-maroon" />
                                  {point}
                                </li>
                              ))}
                            </ul>
                          )}
                          {/* mt-auto keeps the link on the card's baseline so
                              it lines up across a row of uneven descriptions */}
                          <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-maroon text-[0.9rem] font-semibold">
                            Explore {card.title}
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                            </svg>
                          </span>
                        </div>

                        {/* Hover state (lg and up) — same reveal as the home
                            page cards */}
                        <div className="hidden lg:block absolute inset-0 bg-black/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                        <div className="hidden lg:flex absolute inset-0 flex-col items-center justify-center px-6 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          <h3 className="font-heading text-white text-2xl font-bold drop-shadow-lg -translate-y-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                            {card.title}
                          </h3>
                          <div className="translate-y-6 opacity-0 transition-all duration-500 delay-100 group-hover:translate-y-0 group-hover:opacity-100">
                            <p className="text-white/90 text-sm leading-relaxed drop-shadow mt-3">
                              {WING_HOVER_CONTENT[card.slug]?.description ??
                                card.cardDescription}
                            </p>
                            {WING_HOVER_CONTENT[card.slug] && (
                              <ul className="mt-3 space-y-1.5 inline-block text-left">
                                {WING_HOVER_CONTENT[card.slug].points.map((point) => (
                                  <li
                                    key={point}
                                    className="flex items-center gap-2 text-white/90 text-sm drop-shadow"
                                  >
                                    <CheckIcon className="text-[#f87171]" />
                                    {point}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Program Sections — alternating layout */}
              {PROGRAM_SECTIONS.filter(
                (section) => !HIDDEN_SECTION_SLUGS.includes(section.slug)
              ).map((section, i) => (
                <div
                  key={section.slug}
                  id={section.slug}
                  className="bg-[#faf7f2] rounded-2xl px-8 py-6 md:px-10 md:py-7 shadow-sm mb-8 scroll-mt-24"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: "easeOut" as const }}
                    className={`flex flex-col ${
                      i % 2 !== 0 ? "md:flex-row-reverse" : "md:flex-row"
                    } gap-10 items-center`}
                  >
                    {/* Image */}
                    <Link
                      href={`/academics/${section.slug}`}
                      className="block w-full md:w-1/2 relative rounded-2xl overflow-hidden h-80 img-hover-pop group shadow-lg"
                      aria-label={`View ${section.title} details`}
                    >
                      {section.heroImage === PLACEHOLDER_IMAGE ? (
                        <div className="absolute inset-0 bg-[#dcd7cd] flex flex-col items-center justify-center gap-2 text-[#221d22]/45">
                          <ImagePlus size={40} className="opacity-70" />
                          <span className="text-sm font-medium">
                            Image Placeholder
                          </span>
                        </div>
                      ) : (
                        <Image
                          src={section.heroImage}
                          alt={section.title}
                          fill
                          sizes="(max-width: 767px) 100vw, 50vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}
                    </Link>

                    {/* Text */}
                    <div className="w-full md:w-1/2">
                      <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-3">
                        {accentLastWord(section.title)}
                      </h2>
                      {section.tagline && (
                        <p className="font-bold text-charcoal text-lg mb-4">
                          {section.tagline}
                        </p>
                      )}
                      <p className="text-warm-gray leading-relaxed mb-6">
                        {section.cardDescription}
                      </p>
                      <Link
                        href={`/academics/${section.slug}`}
                        className="inline-block border-2 border-maroon text-maroon rounded-full px-6 py-2 font-medium hover:bg-maroon-dark hover:text-white transition-all duration-300"
                      >
                        View &rarr;
                      </Link>
                    </div>
                  </motion.div>
                </div>
              ))}

              {/* CTA */}
              {/* <div className="py-12 bg-gradient-to-r from-maroon to-maroon-dark text-white text-center rounded-2xl px-8">
                <motion.h2
                  {...fadeUp}
                  className="font-serif text-3xl md:text-4xl font-bold mb-4"
                >
                  Ready to Give Your Child the Best Education?
                </motion.h2>
                <motion.p
                  {...fadeUp}
                  transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
                  className="text-white/80 mb-8 text-lg"
                >
                  Schedule a campus visit and see our facilities firsthand.
                </motion.p>
                <div className="flex justify-center gap-4 flex-wrap">
                  <a
                    href={REGISTRATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white text-maroon font-semibold px-8 py-4 rounded-full hover:bg-gray-100 transition-all shadow-lg"
                  >
                    Register Now
                  </a>
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-maroon text-white font-semibold px-8 py-4 rounded-full hover:bg-white hover:text-maroon transition-all shadow-lg"
                  >
                    Schedule a Visit
                  </a>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
