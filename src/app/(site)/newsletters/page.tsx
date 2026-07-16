"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import AdmissionCTA from "@/components/sections/AdmissionCTA";
import SidebarNav from "@/components/ui/SidebarNav";
import { SHOW_LIFE_SIDEBAR } from "@/lib/constants";

const sidebarLinks = [
  { label: "Spotlight", href: "/spotlight" },
  { label: "PR News", href: "/news" },
  { label: "Newsletters", href: "/newsletters" },
  { label: "Gallery", href: "/gallery" },
  { label: "Enrichment Clubs", href: "/enrichment-clubs" },
  { label: "Well-being", href: "/wellbeing" },
];

/* ── Buzz@KWS monthly editions (reference lists no PDF links) ── */
const monthlyEditions = [
  { date: "October 2024", title: "Buzz@KWS, October 2024" },
  { date: "June 2024", title: "Buzz@KWS, June 2024" },
  { date: "April 2024", title: "Buzz@KWS, April 2024" },
  { date: "January 2024", title: "Buzz@KWS, January 2024" },
];

/* ── Khaitan World Weekly bulletins ── */
const weeklyBulletins = [
  "Khaitan World Weekly, Grade 3",
  "Khaitan World Weekly, Grade 4",
  "Khaitan World Weekly, Grade 5",
  "Khaitan World Weekly, Grade 6",
  "Kindergarten Weekly",
  "All About Me",
];

/* ── Recent Buzz@KWS covers.
   Reference images (local files pending — drop into public/assets/ and swap):
   https://khaitan-world-ghaziabad.vercel.app/img/2024_10_kwsoct.jpg
   https://khaitan-world-ghaziabad.vercel.app/img/2024_06_newsjune.jpg
   https://khaitan-world-ghaziabad.vercel.app/img/2024_04_kws_buzz.jpg
   https://khaitan-world-ghaziabad.vercel.app/img/2024_02_kwsnewsletter.jpg ── */
const recentCovers = [
  {
    src: "/assets/christmas1.jpg",
    alt: "Cover of the Buzz@KWS October 2024 edition, showing three girls in festive ethnic wear hugging",
  },
  {
    src: "/assets/openday7.jpg",
    alt: "Cover of the Buzz@KWS June 2024 edition, with young children holding up smiley face cutouts",
  },
  {
    src: "/assets/dance.jpg",
    alt: "Cover of the Buzz@KWS April 2024 edition, showing children lying in a circle around a flower rangoli with painted hands",
  },
  {
    src: "/assets/creativenew.jpg",
    alt: "Cover of the Buzz@KWS January 2024 edition, featuring a student with a display of fresh fruits",
  },
];

/* ── Explore more ── */
const exploreMore = [
  { label: "Read school news and press", href: "/news" },
  { label: "See the latest happenings in Spotlight", href: "/spotlight" },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function NewslettersPage() {
  return (
    <>
      {/* ══════ HERO ══════ */}
      <section className="relative w-full h-[calc(100vh-88px)] flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/assets/learning_studios.jpg)" }}
          role="img"
          aria-label="An early years learning studio at Khaitan World School"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.5) 70%, rgba(0,0,0,0.7) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Newsletters
          </motion.h1>
        </div>
      </section>

      {/* ══════ SIDEBAR + CONTENT LAYOUT ══════ */}
      <section className="bg-light-gray py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar */}
            {SHOW_LIFE_SIDEBAR && (
              <div className="w-full lg:w-80 shrink-0">
                <SidebarNav
                  title="Life @KWS"
                  links={sidebarLinks}
                  ctaLabel="Schedule a Visit"
                  ctaHref="/contact"
                />
              </div>
            )}

            {/* Content */}
            <div className="flex-1 min-w-0">
              {/* Intro */}
              <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm mb-12">
                <div className="max-w-3xl mx-auto text-center">
                  <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: "easeOut" as const }}
                    className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4"
                  >
                    Campus life, <span className="text-maroon">delivered.</span>
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
                    className="text-warm-gray text-base md:text-lg leading-relaxed"
                  >
                    Our newsletters keep families close to the life of the
                    school, from monthly round-ups of milestones and
                    celebrations to weekly grade-level bulletins. Here is the
                    archive.
                  </motion.p>
                </div>
              </div>

              {/* Buzz@KWS, the monthly edition */}
              <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm mb-12">
                <motion.div {...fadeUp} className="text-center mb-10">
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight">
                    Buzz<span className="text-maroon">@KWS</span>, the monthly
                    edition
                  </h2>
                </motion.div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {monthlyEditions.map((edition) => (
                    <motion.div
                      key={edition.title}
                      {...fadeUp}
                      className="bg-light-gray rounded-2xl p-8"
                    >
                      <div className="w-12 h-12 rounded-full bg-maroon/10 flex items-center justify-center mb-5">
                        <Mail size={22} className="text-maroon" />
                      </div>
                      <p className="text-xs font-bold tracking-widest uppercase text-maroon mb-2">
                        {edition.date}
                      </p>
                      <h3 className="font-heading text-lg font-bold text-charcoal">
                        {edition.title}
                      </h3>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Khaitan World Weekly bulletins */}
              <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm mb-12">
                <motion.div {...fadeUp} className="text-center mb-10">
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
                    Khaitan World Weekly{" "}
                    <span className="text-maroon">bulletins</span>
                  </h2>
                  <p className="text-warm-gray text-lg max-w-2xl mx-auto">
                    Grade-level and early years bulletins from the archive.
                  </p>
                </motion.div>

                <motion.ul
                  {...fadeUp}
                  className="grid sm:grid-cols-2 gap-x-10 gap-y-5 max-w-4xl mx-auto"
                >
                  {weeklyBulletins.map((bulletin) => (
                    <li key={bulletin} className="flex items-start gap-3">
                      <CheckCircle2
                        size={20}
                        className="text-maroon shrink-0 mt-0.5"
                      />
                      <span className="text-warm-gray text-[16px] leading-relaxed">
                        {bulletin}
                      </span>
                    </li>
                  ))}
                </motion.ul>
              </div>

              {/* Recent Buzz@KWS covers */}
              <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm mb-12">
                <motion.div {...fadeUp} className="text-center mb-10">
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
                    Recent Buzz<span className="text-maroon">@KWS</span> covers
                  </h2>
                  <p className="text-warm-gray text-lg max-w-2xl mx-auto">
                    The covers of our recent monthly editions, each led by a
                    photograph from campus life.
                  </p>
                </motion.div>

                <div className="grid grid-cols-2 gap-6">
                  {recentCovers.map((cover) => (
                    <motion.div
                      key={cover.src}
                      {...fadeUp}
                      className="rounded-2xl shadow-lg overflow-hidden"
                    >
                      <div className="relative aspect-[4/3] img-hover-pop">
                        <Image
                          src={cover.src}
                          alt={cover.alt}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Explore more */}
              <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm">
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
                        className="group bg-light-gray rounded-2xl p-6 flex items-center gap-4"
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
    </>
  );
}
