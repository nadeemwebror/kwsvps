"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { ImagePlus } from "lucide-react";
import { REGISTRATION_URL, PENDING_MEDIA } from "@/lib/constants";
import { WINGS_PROGRAMS, PROGRAM_SECTIONS } from "@/lib/programs";
import SidebarNav from "@/components/ui/SidebarNav";

const sectionNavItems = [
  { label: "Wings of Learning", href: "#wings-of-learning" },
  { label: "Visual Arts", href: "#visual-arts" },
  { label: "Performing Arts", href: "#performing-arts" },
  { label: "Sports", href: "#sports" },
  { label: "Digital Literacy", href: "#digital-literacy" },
  { label: "Special Education", href: "#special-education" },
  { label: "Smart Classrooms", href: "#smart-classrooms" },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function AcademicsPage() {
  return (
    <>
      {/* Hero with Title Overlay — placeholder until PENDING_MEDIA.academics.heroImage is set */}
      <section className="relative w-full h-[85vh] flex items-end">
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
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            ACADEMICS
          </motion.h1>
        </div>
      </section>

      {/* Sidebar + Content Layout */}
      <section className="bg-light-gray py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar */}
            <div className="w-full lg:w-80 shrink-0">
              <SidebarNav
                title="Learning"
                links={sectionNavItems}
                ctaLabel="Schedule a Visit"
                ctaHref="/contact"
              />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              {/* Wings of Learning */}
              <div
                id="wings-of-learning"
                className="bg-white rounded-2xl p-8 md:p-10 shadow-sm mb-12 scroll-mt-24"
              >
                <div className="text-center">
                  <motion.h2
                    {...fadeUp}
                    className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4"
                  >
                    Wings of <span className="text-maroon">Learning</span>
                  </motion.h2>
                  <motion.p
                    {...fadeUp}
                    transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
                    className="text-warm-gray text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-12"
                  >
                    Learning unfolds through four key stages — Foundation,
                    Preparatory, Middle, and Senior — each thoughtfully designed to
                    nurture growth appropriate to every age and stage of development.
                  </motion.p>
                </div>

                <div className="divide-y divide-gray-200">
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
                      className={`flex flex-col ${
                        i % 2 !== 0 ? "md:flex-row-reverse" : "md:flex-row"
                      } gap-8 items-center py-10 first:pt-0 last:pb-0`}
                    >
                      {/* Image */}
                      <Link
                        href={`/academics/${card.slug}`}
                        className="block w-full md:w-1/2 relative rounded-2xl overflow-hidden h-64 img-hover-pop group"
                        aria-label={`View ${card.title} details`}
                      >
                        <Image
                          src={card.heroImage}
                          alt={card.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-5 text-center">
                          <h3 className="font-heading text-white text-lg font-semibold drop-shadow-lg">
                            {card.title}
                          </h3>
                        </div>
                      </Link>
                      {/* Text */}
                      <div className="w-full md:w-1/2">
                        <h3 className="font-heading text-2xl font-bold text-charcoal mb-3">
                          {card.title.split(" ").slice(0, -1).join(" ")}{" "}
                          <span className="text-maroon">{card.title.split(" ").at(-1)}</span>
                        </h3>
                        <p className="text-warm-gray leading-relaxed">
                          {card.cardDescription}
                        </p>
                        <Link
                          href={`/academics/${card.slug}`}
                          className="inline-block mt-5 border-2 border-maroon text-maroon rounded-full px-6 py-2 font-medium hover:bg-maroon-dark hover:text-white transition-all duration-300"
                        >
                          View &rarr;
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Program Sections — alternating layout */}
              {PROGRAM_SECTIONS.map((section, i) => (
                <div
                  key={section.slug}
                  id={section.slug}
                  className="bg-white rounded-2xl p-8 md:p-10 shadow-sm mb-12 scroll-mt-24"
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
                      <Image
                        src={section.heroImage}
                        alt={section.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>

                    {/* Text */}
                    <div className="w-full md:w-1/2">
                      <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-3">
                        {section.title}
                      </h2>
                      <p className="font-bold text-charcoal text-lg mb-4">
                        {section.tagline}
                      </p>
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
              <div className="py-20 bg-gradient-to-r from-maroon to-maroon-dark text-white text-center rounded-2xl px-8">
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
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
