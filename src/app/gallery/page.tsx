"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { GALLERY_ITEMS } from "@/lib/constants";

const categories = [
  "All",
  ...Array.from(new Set(GALLERY_ITEMS.map((i) => i.category))),
];

export default function GalleryPage() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.category === active);

  return (
    <>
      {/* ── Hero Image ── */}
      <div
        className="w-full h-[85vh] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://khaitanworld.com/wp-content/uploads/2022/10/inaugurationceremony6.jpg')",
        }}
      />

      {/* ── Title Section ── */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="font-serif italic text-maroon text-4xl md:text-5xl mb-4">
            Gallery
          </h1>
          <p className="text-warm-gray text-lg max-w-2xl">
            Glimpses of life, learning, and celebration at Khaitan World School.
          </p>
        </div>
      </section>

      {/* ── Section Nav Bar (Category Filter) ── */}
      <div
        className="sticky top-0 z-30"
        style={{
          background: "linear-gradient(90deg, #8B1A1A 0%, #1B2A4A 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center gap-6 py-3 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`text-white text-sm font-medium tracking-wide transition-all whitespace-nowrap pb-1 ${
                active === cat
                  ? "border-b-2 border-white opacity-100"
                  : "border-b-2 border-transparent opacity-75 hover:opacity-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ── Gallery Grid ── */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-serif italic text-maroon text-2xl md:text-3xl text-center mb-12">
            {active === "All" ? "All Moments" : active}
          </h2>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filtered.map((item, i) => (
              <motion.div
                key={`${item.title}-${i}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: i * 0.04,
                  duration: 0.4,
                  ease: "easeOut" as const,
                }}
                className="break-inside-avoid rounded-xl overflow-hidden group cursor-pointer relative"
              >
                <div
                  className={`w-full relative ${
                    item.aspect === "portrait"
                      ? "h-80"
                      : item.aspect === "landscape"
                        ? "h-48"
                        : "h-60"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                  <div>
                    <span className="text-gold text-xs font-semibold tracking-widest uppercase">
                      {item.category}
                    </span>
                    <p className="text-white font-serif text-lg mt-1">
                      {item.title}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* ── Load More Button ── */}
          <div className="flex justify-center mt-14">
            <button className="px-8 py-3 border-2 border-maroon text-maroon font-medium rounded-full hover:bg-maroon hover:text-white transition-colors duration-300">
              View All Photos
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
