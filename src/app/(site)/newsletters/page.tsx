"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";
import AdmissionCTA from "@/components/sections/AdmissionCTA";
import PdfThumbnail from "@/components/ui/PdfThumbnail";
import PdfFlipbook from "@/components/ui/PdfFlipbook";
import HeroBackground from "@/components/ui/HeroBackground";

/* ── Buzz@KWS editions ──
   `pdf` is the file dropped into public/newsletters/ — the card thumbnail is
   page 1 of that file and clicking it opens the reader. Until the PDF is in
   place the card shows a "coming soon" placeholder and stays un-clickable, so
   publishing an edition is just a matter of copying the PDF in under the name
   below.

   Keep spaces out of the filename. A path holding both a literal `@` and an
   encoded space 404s on the production host — it served
   `Buzz-@KWS-AUG%202025.pdf` as a 404 while the same file answered fine at
   `Buzz-%40KWS-AUG%202025.pdf`. `next dev` serves either, so this only ever
   shows up once deployed, as an edition stuck on "coming soon". */
const recentCovers = [
  {
    title: "Buzz@KWS, June 2024",
    pdf: "/newsletters/Buzz-@KWS-June2024.pdf",
    alt: "Cover of the Buzz@KWS June 2024 edition",
  },
  {
    title: "Buzz@KWS, August 2025",
    pdf: "/newsletters/Buzz-@KWS-Aug2025.pdf",
    alt: "Cover of the Buzz@KWS August 2025 edition",
  },
  // {
  //   title: "Buzz@KWS, April 2024",
  //   pdf: "/newsletters/2024_04_kws_buzz.pdf",
  //   alt: "Cover of the Buzz@KWS April 2024 edition",
  // },
  // {
  //   title: "Buzz@KWS, January 2024",
  //   pdf: "/newsletters/2024_02_kwsnewsletter.pdf",
  //   alt: "Cover of the Buzz@KWS January 2024 edition",
  // },
];

/* ── Explore more ── */
const exploreMore = [
  { label: "See the latest happenings in Achievements", href: "/achievements" },
  { label: "See our awards and recognition", href: "/awards" },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function NewslettersPage() {
  /* Which edition the reader is showing, and which PDFs actually exist. */
  const [openPdf, setOpenPdf] = useState<{ file: string; title: string } | null>(
    null
  );
  const [readablePdfs, setReadablePdfs] = useState<Record<string, boolean>>({});

  return (
    <>
      {/* ══════ HERO ══════ */}
      <section className="relative w-full aspect-square flex items-end md:aspect-auto md:h-hero overflow-hidden">
        <HeroBackground
          src="/assets/newsletters-hero.jpg"
          alt="Buzz@KWS — the Khaitan World School newsletter banner"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.03) 0%, rgba(0,0,0,0.22) 70%, rgba(0,0,0,0.38) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-10 md:pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Buzz @KWS
          </motion.h1>
        </div>
      </section>

      {/* ══════ SIDEBAR + CONTENT LAYOUT ══════ */}
      <section className="bg-[#faf7f2] py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-10">
            <div className="flex-1 min-w-0">
              {/* Intro */}
              <div className="bg-light-gray rounded-2xl px-8 py-6 md:px-10 md:py-7 shadow-sm mb-8">
                <div className="max-w-3xl mx-auto text-center">
                  <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: "easeOut" as const }}
                    className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4"
                  >
                    Buzz: The Story of{" "}
                    <span className="text-maroon">School Life</span>
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
                    className="text-warm-gray text-base md:text-lg leading-relaxed"
                  >
                    Buzz is our quarterly celebration of life at school, a
                    vibrant kaleidoscope of learning, laughter, creativity and
                    achievement. Led by the school&apos;s Literary Team, it
                    brings together the many moments that make each day
                    meaningful.
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
                    className="text-warm-gray text-base md:text-lg leading-relaxed mt-4"
                  >
                    More than a collection of events, each edition reflects the
                    energy of a school that is always alive with ideas and
                    possibilities, bringing our students, families and wider
                    community together through the stories that connect us.
                  </motion.p>
                </div>
              </div>

              {/* Buzz@KWS editions */}
              <div className="bg-light-gray rounded-2xl px-8 py-6 md:px-10 md:py-7 shadow-sm mb-8">
                <motion.div {...fadeUp} className="text-center mb-10">
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
                    Buzz<span className="text-maroon">@KWS</span>
                  </h2>
                  <p className="text-warm-gray text-lg max-w-2xl mx-auto">
                    Our recent editions. Open any cover to read the full
                    newsletter here on the site.
                  </p>
                </motion.div>

                {/* auto-fit keeps the row centred however many editions are live */}
                <div className="grid grid-cols-[repeat(auto-fit,minmax(140px,270px))] justify-center gap-6">
                  {recentCovers.map((cover) => {
                    const isReadable = readablePdfs[cover.pdf];

                    return (
                      <motion.div key={cover.pdf} {...fadeUp}>
                        <button
                          type="button"
                          disabled={!isReadable}
                          onClick={() =>
                            setOpenPdf({ file: cover.pdf, title: cover.title })
                          }
                          aria-label={
                            isReadable ? `Read ${cover.title}` : cover.alt
                          }
                          className="group block w-full text-left rounded-2xl shadow-lg overflow-hidden transition-transform duration-300 enabled:hover:-translate-y-1 enabled:cursor-pointer disabled:cursor-default"
                        >
                          {/* Cover + play badge — the badge only appears once
                              the PDF has rendered, so a "coming soon" card
                              never looks openable */}
                          <span className="relative block">
                            <PdfThumbnail
                              file={cover.pdf}
                              alt={cover.alt}
                              className="aspect-[3/4]"
                              onStatusChange={(ok) =>
                                setReadablePdfs((prev) =>
                                  prev[cover.pdf] === ok
                                    ? prev
                                    : { ...prev, [cover.pdf]: ok }
                                )
                              }
                            />
                            {isReadable && (
                              <span
                                aria-hidden
                                className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/25"
                              >
                                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/85 shadow-lg ring-1 ring-black/5 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-white">
                                  <Play
                                    size={22}
                                    className="ml-0.5 text-maroon fill-maroon"
                                  />
                                </span>
                              </span>
                            )}
                          </span>
                          <span
                            className={`block bg-white px-4 py-3 text-[13px] font-semibold transition-colors ${
                              isReadable
                                ? "text-charcoal group-hover:text-maroon"
                                : "text-warm-gray/70"
                            }`}
                          >
                            {cover.title}
                          </span>
                        </button>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Explore more */}
              <div className="bg-light-gray rounded-2xl px-8 py-6 md:px-10 md:py-7 shadow-sm">
                <motion.div {...fadeUp} className="text-center mb-10">
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight">
                    Explore <span className="text-maroon">more</span>
                  </h2>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                  {exploreMore.map((item) => (
                    <motion.div key={item.href} {...fadeUp}>
                      <Link
                        href={item.href}
                        className="group bg-[#faf7f2] rounded-2xl px-6 py-4 flex items-center gap-4"
                      >
                        <span className="w-10 h-10 rounded-full bg-maroon/10 flex items-center justify-center shrink-0">
                          <ArrowRight size={18} className="text-maroon" />
                        </span>
                        <span className="font-semibold text-charcoal flex-1">
                          {item.label}
                        </span>
                        <ArrowRight
                          size={16}
                          className="text-warm-gray group-hover:text-maroon transition-colors"
                        />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AdmissionCTA />

      <PdfFlipbook
        file={openPdf?.file ?? null}
        title={openPdf?.title}
        onClose={() => setOpenPdf(null)}
      />
    </>
  );
}
