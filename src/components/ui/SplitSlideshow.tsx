"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ImagePlus } from "lucide-react";
import type { Slide } from "@/components/ui/ImageSlideshow";

/** How long each slide holds before the next one comes in. */
const AUTOPLAY_MS = 4000;

/**
 * Full-width slideshow with the photo on the left and a terracotta caption
 * panel on the right — currently used only on the Mentor Empowerment page.
 * Advances on its own; pauses while hovered or focused.
 */
export default function SplitSlideshow({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  /* Auto-advance and the photo push are motion the viewer didn't ask for, so
     both are dropped when the system asks for reduced motion. */
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  /* Hold while scrolled past, so the slides aren't cycling out of sight — and
     on the way back in, replay the push on the slide that's showing, which
     would otherwise sit frozen at the end of its zoom. */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setOnScreen(entry.isIntersecting);
        if (!entry.isIntersecting) return;
        root
          .querySelectorAll<HTMLElement>("[data-active='true'] img")
          .forEach((img) =>
            img.getAnimations().forEach((animation) => {
              animation.cancel();
              animation.play();
            })
          );
      },
      { threshold: 0.2 }
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  /* Keyed on `index`, so using the arrows also restarts the clock and the new
     slide gets its full dwell rather than the tail of the previous one. */
  useEffect(() => {
    if (paused || !onScreen || reduceMotion || slides.length < 2) return;
    const timer = setTimeout(
      () => setIndex((i) => (i + 1) % slides.length),
      AUTOPLAY_MS
    );
    return () => clearTimeout(timer);
  }, [index, paused, onScreen, reduceMotion, slides.length]);

  const go = (delta: number) =>
    setIndex((i) => (i + delta + slides.length) % slides.length);

  return (
    /* No pause on hover — the slideshow is 85vh of full-bleed photo, so the
       cursor rests on it whenever the section is on screen and hovering would
       leave it permanently frozen. Keyboard focus still holds it. */
    <div
      ref={rootRef}
      className="w-full"
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="flex flex-col md:flex-row overflow-hidden">
        {/* Photo — left two-thirds */}
        <div className="relative w-full md:w-[65%] h-[55vh] md:h-[85vh] overflow-hidden">
          {slides.map((slide, i) => (
            <div
              key={i}
              data-active={i === index}
              aria-hidden={i !== index}
              className={`absolute inset-0 transition-opacity duration-700 ${
                i === index ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              {slide.image ? (
                <Image
                  src={slide.image}
                  alt={slide.caption}
                  fill
                  sizes="(max-width: 767px) 100vw, 65vw"
                  className={`object-cover ${
                    i === index && !reduceMotion
                      ? "animate-[kenBurns_4.5s_ease-out_forwards]"
                      : ""
                  }`}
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
        <div className="relative w-full md:w-[35%] min-w-0 bg-taupe-400 flex flex-col px-5 py-6 sm:px-8 md:px-12 md:py-8 lg:px-14 lg:py-9 min-h-[240px] sm:min-h-[260px] md:min-h-0">
          {/* text-left opts out of the site-wide justified body copy: at this
              size in a third-column measure there are only a few words per
              line, so justification stretches the gaps into rivers. */}
          <p
            key={index}
            className="text-left text-balance text-white font-serif font-medium text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug md:leading-snug lg:leading-snug animate-[captionIn_0.6s_ease-out]"
          >
            {slides[index].caption}
          </p>

          <div className="mt-auto flex items-center justify-between gap-4 pt-8">
            {/* Which slide is showing, and how far the current one has run. */}
            <div className="flex items-center gap-2" aria-hidden="true">
              {slides.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === index ? "w-7 bg-cream" : "w-1.5 bg-cream/40"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous slide"
                className="grid place-items-center w-11 h-11 shrink-0 rounded-full border border-cream/60 text-cream bg-cream/15 hover:bg-cream/30 transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next slide"
                className="grid place-items-center w-11 h-11 shrink-0 rounded-full border border-cream/60 text-cream hover:bg-cream/20 transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
