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
      {/* ── Hero with Title Overlay ── */}
      <section className="relative w-full h-[85vh] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://khaitanworld.com/wp-content/uploads/2022/10/inaugurationceremony6.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            GALLERY
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            Glimpses of life, learning, and celebration at Khaitan World School.
          </motion.p>
        </div>
      </section>

      {/* ── Sidebar + Content Layout ── */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar — Category Filter */}
            <div className="w-full lg:w-80 shrink-0">
              <div className="bg-maroon rounded-2xl p-8 text-white sticky top-8">
                <h3 className="font-serif text-2xl md:text-3xl font-bold mb-8">
                  Gallery
                </h3>
                <ul>
                  {categories.map((cat, i) => (
                    <li key={cat}>
                      <button
                        onClick={() => setActive(cat)}
                        className={`block w-full text-left py-3 text-sm font-medium transition-colors ${
                          active === cat
                            ? "text-white"
                            : "text-white/70 hover:text-white"
                        }`}
                      >
                        {active === cat && (
                          <span className="mr-2">&#9656;</span>
                        )}
                        {cat}
                      </button>
                      {i < categories.length - 1 && (
                        <div className="border-b border-white/20" />
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <h2 className="font-serif italic text-maroon text-2xl md:text-3xl text-center mb-12">
                {active === "All" ? "All Moments" : active}
              </h2>

              <div className="columns-1 sm:columns-2 gap-4 space-y-4">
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
          </div>
        </div>
      </section>
    </>
  );
}
