"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ImagePlus } from "lucide-react";

export type Slide = {
  caption: string;
  /** Optional photo path — the slide shows an image placeholder until set */
  image?: string;
};

export default function ImageSlideshow({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  /* A lone photo has nothing to page through — arrows and a "1 / 1" would
     only read as broken controls. */
  const hasControls = slides.length > 1;

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="relative h-[50vh] md:h-[70vh] rounded-2xl overflow-hidden">
        {slides.map((slide, i) => (
          <div
            key={i}
            aria-hidden={i !== index}
            className={`absolute inset-0 transition-opacity duration-500 ${
              i === index ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            {slide.image ? (
              <Image
                src={slide.image}
                alt={slide.caption}
                fill
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-charcoal flex flex-col items-center justify-center gap-2 text-white/50">
                <ImagePlus size={40} className="opacity-70" />
                <span className="text-sm font-medium">Image Placeholder</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 md:bottom-8 md:left-8 pr-16 text-white text-xl md:text-3xl font-heading font-semibold drop-shadow-lg">
              {slide.caption}
            </p>
          </div>
        ))}

        {hasControls && (
          <>
            <button
              type="button"
              onClick={() =>
                setIndex((index - 1 + slides.length) % slides.length)
              }
              aria-label="Previous slide"
              className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/20 hover:bg-white/40 text-white p-2 backdrop-blur-sm transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              type="button"
              onClick={() => setIndex((index + 1) % slides.length)}
              aria-label="Next slide"
              className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/20 hover:bg-white/40 text-white p-2 backdrop-blur-sm transition-colors"
            >
              <ChevronRight size={24} />
            </button>

            <div className="absolute bottom-4 right-5 z-10 text-white/80 text-xs font-medium bg-black/30 rounded-full px-3 py-1 backdrop-blur-sm">
              {index + 1} / {slides.length}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
