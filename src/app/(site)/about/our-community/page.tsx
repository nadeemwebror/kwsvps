"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { COMMUNITY_SECTIONS } from "@/lib/community";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function OurCommunityPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full h-hero flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/assets/directorup.jpg)" }}
          role="img"
          aria-label="Our Community — Khaitan World School"
        />
        <div className="absolute inset-0 bg-black/8" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Our Community
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            The mentors, parents and everyday heroes who make Khaitan World
            School what it is.
          </motion.p>
        </div>
      </section>

      {/* Three sections */}
      <section className="bg-light-gray py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {COMMUNITY_SECTIONS.map((section, i) => (
              <motion.div
                key={section.slug}
                {...fadeUp}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: "easeOut" as const,
                }}
              >
                <Link
                  href={`/about/our-community/${section.slug}`}
                  className="group block h-full rounded-2xl overflow-hidden bg-[#faf7f2] shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
                >
                  <div className="relative h-56 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={section.heroImage}
                      alt={section.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-7 py-5">
                    <h2 className="font-heading text-charcoal text-xl md:text-2xl font-bold tracking-tight mb-3">
                      {section.title}
                    </h2>
                    <p className="text-warm-gray text-sm leading-relaxed mb-5">
                      {section.cardDescription}
                    </p>
                    <span className="inline-flex items-center gap-2 text-maroon font-semibold text-sm">
                      Read more
                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
