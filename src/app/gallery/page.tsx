"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import PageHero from "@/components/ui/PageHero";
import { GALLERY_ITEMS } from "@/lib/constants";

const categories = ["All", ...Array.from(new Set(GALLERY_ITEMS.map((i) => i.category)))];

export default function GalleryPage() {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === active);

  return (
    <>
      <PageHero
        title="Photo"
        highlight="Gallery"
        subtitle="Glimpses of life, learning, and celebration at Khaitan World School."
        breadcrumb="Gallery"
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  active === cat
                    ? "bg-maroon text-white shadow-md"
                    : "bg-cream text-charcoal hover:bg-maroon/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filtered.map((item, i) => (
              <motion.div
                key={`${item.title}-${i}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="break-inside-avoid rounded-2xl overflow-hidden group cursor-pointer relative shadow-sm hover:shadow-xl transition-all"
              >
                <div
                  className={`w-full relative ${
                    item.aspect === "portrait" ? "h-80" : item.aspect === "landscape" ? "h-48" : "h-60"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <span className="text-gold text-xs font-semibold tracking-wide uppercase">{item.category}</span>
                    <p className="text-white font-serif text-lg font-bold">{item.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
