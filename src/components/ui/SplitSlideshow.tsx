"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ImagePlus } from "lucide-react";
import type { Slide } from "@/components/ui/ImageSlideshow";

/**
 * Full-width slideshow with the photo on the left and a terracotta caption
 * panel on the right — currently used only on the Mentor Empowerment page.
 */
export default function SplitSlideshow({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);

  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row overflow-hidden">
        {/* Photo — left two-thirds */}
        <div className="relative w-full md:w-[65%] h-[55vh] md:h-[85vh]">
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
            </div>
          ))}
        </div>

        {/* Caption panel — right third */}
        <div className="relative w-full md:w-[35%]  bg-taupe-400 flex flex-col px-8 py-6 md:px-12 md:py-8 lg:px-14 lg:py-9 min-h-[260px] md:min-h-0">
          <p
            key={index}
            className="text-white font-serif font-medium text-3xl md:text-4xl lg:text-5xl leading-snug md:leading-snug lg:leading-snug animate-[fadeIn_0.5s_ease]"
          >
            {slides[index].caption}
          </p>

          <div className="mt-auto flex items-center justify-end gap-3 pt-8">
            <button
              type="button"
              onClick={() =>
                setIndex((index - 1 + slides.length) % slides.length)
              }
              aria-label="Previous slide"
              className="rounded-full border border-cream/60 text-cream bg-cream/15 hover:bg-cream/30 p-2.5 transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => setIndex((index + 1) % slides.length)}
              aria-label="Next slide"
              className="rounded-full border border-cream/60 text-cream hover:bg-cream/20 p-2.5 transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
