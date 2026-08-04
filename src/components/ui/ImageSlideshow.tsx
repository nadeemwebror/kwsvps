"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ImagePlus } from "lucide-react";

export type Slide = {
  caption: string;
  /** Optional photo path — the slide shows an image placeholder until set */
  image?: string;
};

/* The frame is capped at max-w-7xl (1280px) less px-6 padding either side. */
const SIZES = "(max-width: 768px) 100vw, 1232px";

/* The frame is 2:1. Anything at least this wide simply fills it — the sliver
   cropped off a 16:9 shot is less noticeable than letterboxing it. Narrower
   than this (4:3, portrait) is contained and bordered instead, so the photo
   is shown whole. */
const FILL_MIN_RATIO = 1.75;

/** How long each slide holds before the next one comes in. */
const AUTOPLAY_MS = 3000;

export default function ImageSlideshow({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  /* Intrinsic width/height ratio per slide, learned on load. */
  const [ratios, setRatios] = useState<Record<number, number>>({});
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  /* A lone photo has nothing to page through — arrows and a "1 / 1" would
     only read as broken controls. */
  const hasControls = slides.length > 1;

  const go = (delta: number) =>
    setIndex((i) => (i + delta + slides.length) % slides.length);

  /* Auto-advance is motion the viewer didn't ask for, so it's dropped when the
     system asks for reduced motion. */
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  /* Hold while scrolled past, so the slides aren't cycling out of sight. */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  /* Keyed on `index`, so using the arrows also restarts the clock and the new
     slide gets its full dwell rather than the tail of the previous one.
     Deliberately no pause-on-hover: the frame is most of the viewport, so the
     cursor rests on it and the slideshow would sit frozen. */
  useEffect(() => {
    if (paused || !onScreen || reduceMotion || !hasControls) return;
    const timer = setTimeout(
      () => setIndex((i) => (i + 1) % slides.length),
      AUTOPLAY_MS
    );
    return () => clearTimeout(timer);
  }, [index, paused, onScreen, reduceMotion, hasControls, slides.length]);

  return (
    <div
      ref={rootRef}
      className="max-w-7xl mx-auto px-4 sm:px-6"
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* 2:1, and no max-height — a height cap would shrink the width to hold
          the ratio, leaving the frame narrower than the container. Phones get
          3:2: at 320px a 2:1 frame is only 136px tall, which reduced every
          photo to a letterbox strip with the caption sitting across most of it. */}
      <div className="relative mx-auto aspect-3/2 sm:aspect-2/1 rounded-2xl overflow-hidden bg-charcoal shadow-2xl">
        {slides.map((slide, i) => {
          const ratio = ratios[i];
          /* Until the ratio is known, assume it fills — most photos do, and
             the fallback avoids a letterbox flashing in and back out. */
          const fills = ratio === undefined || ratio >= FILL_MIN_RATIO;

          return (
            <div
              key={i}
              aria-hidden={i !== index}
              className={`absolute inset-0 transition-opacity duration-500 ${
                i === index ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              {slide.image ? (
                fills ? (
                  /* Ratio matches the frame — show it edge to edge. */
                  <Image
                    src={slide.image}
                    alt={slide.caption}
                    fill
                    sizes={SIZES}
                    onLoad={(e) => {
                      const el = e.currentTarget;
                      if (el.naturalWidth && ratios[i] === undefined) {
                        setRatios((prev) => ({
                          ...prev,
                          [i]: el.naturalWidth / el.naturalHeight,
                        }));
                      }
                    }}
                    className="object-cover"
                  />
                ) : (
                  <>
                    {/* Portrait or squarish: the photo is shown whole and
                        bordered, and the margin either side fills with a
                        blurred copy of the same frame rather than dead space.
                        Over-scaled so the blur has pixels to bleed into
                        instead of fading out at the edges. */}
                    <Image
                      src={slide.image}
                      alt=""
                      aria-hidden
                      fill
                      sizes={SIZES}
                      className="object-cover scale-110 blur-xl"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div
                        style={{ aspectRatio: ratio }}
                        className="relative h-full max-h-full max-w-full ring-1 ring-white/40 shadow-[0_0_30px_rgba(0,0,0,0.35)]"
                      >
                        <Image
                          src={slide.image}
                          alt={slide.caption}
                          fill
                          sizes={SIZES}
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </>
                )
              ) : (
                <div className="absolute inset-0 bg-charcoal flex flex-col items-center justify-center gap-2 text-white/50">
                  <ImagePlus size={40} className="opacity-70" />
                  <span className="text-sm font-medium">Image Placeholder</span>
                </div>
              )}
              <div className="absolute inset-0 bg-linear-to-t from-black/25 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 md:bottom-8 md:left-8 pr-14 sm:pr-16 text-white text-base sm:text-xl md:text-3xl font-heading font-semibold drop-shadow-lg">
                {slide.caption}
              </p>
            </div>
          );
        })}

        {hasControls && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous slide"
              className="absolute left-2 md:left-5 top-1/2 -translate-y-1/2 z-10 grid place-items-center w-11 h-11 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-sm transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next slide"
              className="absolute right-2 md:right-5 top-1/2 -translate-y-1/2 z-10 grid place-items-center w-11 h-11 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-sm transition-colors"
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
