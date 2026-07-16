"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import SidebarNav from "@/components/ui/SidebarNav";
import { SHOW_LIFE_SIDEBAR } from "@/lib/constants";

/* ── Sidebar links (Life @KWS section) ── */
const sidebarLinks = [
  { label: "Spotlight", href: "/spotlight" },
  { label: "PR News", href: "/news" },
  { label: "Newsletters", href: "/newsletters" },
  { label: "Gallery", href: "/gallery" },
  { label: "Enrichment Clubs", href: "/enrichment-clubs" },
  { label: "Well-being", href: "/wellbeing" },
];

/* ── Gallery photos (public/images/gallery) ── */
const galleryItems = [
  { title: "Students performing at KalaMahotsav", image: "/images/gallery/2025_02_kala4.jpg", aspect: "landscape" },
  { title: "Sports day on the field", image: "/images/gallery/2025_02_sport1.jpg", aspect: "square" },
  { title: "Parents at a school event", image: "/images/gallery/2025_02_parent1.jpg", aspect: "portrait" },
  { title: "SEWA community activity", image: "/images/gallery/2025_02_sewa1.jpg", aspect: "landscape" },
  { title: "Student-led conference", image: "/images/gallery/2023_12_slc2-600x337-300x300_c.jpg", aspect: "square" },
  { title: "Nursery sports day", image: "/images/gallery/2025_03_nur5.jpg", aspect: "portrait" },
  { title: "Team games at the sports meet", image: "/images/gallery/2025_02_sport2.jpg", aspect: "landscape" },
  { title: "Orientation Day", image: "/images/gallery/2025_04_ori2.jpg", aspect: "square" },
  { title: "World Art Day celebration", image: "/images/gallery/2025_05_worl3.jpg", aspect: "landscape" },
  { title: "Life at KWS", image: "/images/gallery/2025_11_kwsgallery4.jpg", aspect: "portrait" },
  { title: "Moments around campus", image: "/images/gallery/2025_11_kwsgallery15.jpg", aspect: "square" },
  { title: "Learning in action", image: "/images/gallery/2025_11_kwsgallery18.jpg", aspect: "landscape" },
  { title: "The KWS community", image: "/images/gallery/2025_11_kwsgallery19.jpg", aspect: "square" },
];

export default function GalleryPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const showPrev = useCallback(() => {
    setLightboxIndex((i) =>
      i === null ? null : (i + galleryItems.length - 1) % galleryItems.length
    );
  }, []);
  const showNext = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i + 1) % galleryItems.length));
  }, []);

  // Keyboard navigation + scroll lock while the lightbox is open
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxIndex, showPrev, showNext]);

  return (
    <>
      {/* ── Hero with Title Overlay ── */}
      <section className="relative w-full h-[calc(100vh-88px)] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/inaugurationceremony6.jpg')",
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
            Gallery
          </motion.h1>
        </div>
      </section>

      {/* ── Sidebar + Content Layout ── */}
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
              {/* Intro + Masonry Grid */}
              <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm mb-12">
                <div className="max-w-3xl mx-auto text-center mb-12">
                  <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: "easeOut" as const }}
                    className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4"
                  >
                    Gallery <span className="text-maroon">@KWS.</span>
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
                    className="text-warm-gray text-base md:text-lg leading-relaxed"
                  >
                    A window into everyday life at Khaitan World School: the spaces our
                    children learn in, the events that fill our calendar, and the
                    moments that make up the KWS community.
                  </motion.p>
                </div>

                <div className="columns-1 sm:columns-2 gap-4 space-y-4">
                  {galleryItems.map((item, i) => (
                    <motion.div
                      key={`${item.title}-${i}`}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        delay: i * 0.04,
                        duration: 0.4,
                        ease: "easeOut" as const,
                      }}
                      className="break-inside-avoid rounded-xl overflow-hidden group cursor-pointer relative img-hover-pop"
                      onClick={() => setLightboxIndex(i)}
                      role="button"
                      tabIndex={0}
                      aria-label={`View ${item.title}`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setLightboxIndex(i);
                        }
                      }}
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
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Lightbox preview ── */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center"
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={galleryItems[lightboxIndex].title}
          >
            {/* Close */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-5 right-5 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
              aria-label="Close preview"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Previous */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              className="absolute left-3 md:left-6 z-10 w-11 h-11 md:w-12 md:h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-7 h-7" />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: "easeOut" as const }}
              className="relative w-[90vw] h-[80vh] max-w-6xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={galleryItems[lightboxIndex].image}
                alt={galleryItems[lightboxIndex].title}
                fill
                sizes="90vw"
                className="object-contain"
                priority
              />
              <p className="absolute -bottom-9 left-0 right-0 text-center text-white/80 text-sm">
                {galleryItems[lightboxIndex].title}
                <span className="text-white/50">
                  {" "}
                  · {lightboxIndex + 1} / {galleryItems.length}
                </span>
              </p>
            </motion.div>

            {/* Next */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              className="absolute right-3 md:right-6 z-10 w-11 h-11 md:w-12 md:h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-7 h-7" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
