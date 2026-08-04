"use client";

import { useCallback, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type LightboxPhoto = {
  src: string;
  alt: string;
  /** Shown under the photo, ahead of the position counter */
  caption?: string;
};

/**
 * Full-screen photo preview: click the backdrop, the close button or Escape to
 * dismiss, arrows or arrow keys to move through the set. Page scroll is locked
 * while it is open.
 *
 * `index` of null means closed — the parent owns which photo is showing.
 */
export default function PhotoLightbox({
  photos,
  index,
  onIndexChange,
}: {
  photos: LightboxPhoto[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
}) {
  const close = useCallback(() => onIndexChange(null), [onIndexChange]);

  const showPrev = useCallback(() => {
    if (index === null) return;
    onIndexChange((index + photos.length - 1) % photos.length);
  }, [index, photos.length, onIndexChange]);

  const showNext = useCallback(() => {
    if (index === null) return;
    onIndexChange((index + 1) % photos.length);
  }, [index, photos.length, onIndexChange]);

  useEffect(() => {
    if (index === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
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
  }, [index, close, showPrev, showNext]);

  const photo = index === null ? null : photos[index];

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={photo.alt}
        >
          <button
            onClick={close}
            className="absolute top-5 right-5 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
            aria-label="Close preview"
          >
            <X className="w-6 h-6" />
          </button>

          {photos.length > 1 && (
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
          )}

          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25, ease: "easeOut" as const }}
            /* `dvh` not `vh`: with the browser chrome showing, 80vh measured
               against the taller URL-bar-hidden viewport and pushed the caption
               below the fold. Inset from the edges so the arrow buttons sit
               beside the photo rather than on top of it. */
            className="relative w-[74vw] sm:w-[82vw] md:w-[90vw] h-[70dvh] sm:h-[76dvh] md:h-[80dvh] max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="90vw"
              className="object-contain"
              priority
            />
            <p className="absolute -bottom-9 left-0 right-0 text-center text-white/80 text-sm">
              {photo.caption}
              {photos.length > 1 && (
                <span className="text-white/50">
                  {photo.caption ? " · " : ""}
                  {(index ?? 0) + 1} / {photos.length}
                </span>
              )}
            </p>
          </motion.div>

          {photos.length > 1 && (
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
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
