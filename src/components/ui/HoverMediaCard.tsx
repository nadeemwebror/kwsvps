"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ImagePlus } from "lucide-react";

/**
 * Media tile with a visible title and a description overlay revealed on
 * hover. Shows a dashed image placeholder until an `image` path is
 * provided (set per item in src/lib/programs.ts).
 *
 * The description is also reachable by tapping. A touch screen has no hover
 * state, so on a phone the panel could never be opened at all and the copy was
 * simply invisible — on pages like the wing details that is most of the
 * section's content. Pointer devices keep the hover reveal exactly as before.
 */
export default function HoverMediaCard({
  title,
  description,
  image,
  index = 0,
}: {
  title: string;
  description: string;
  image?: string;
  index?: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: "easeOut" as const }}
      onClick={() => setOpen((v) => !v)}
      className={`group relative h-56 md:h-64 rounded-2xl overflow-hidden ${
        image ? "shadow-md" : "border-2 border-dashed border-warm-gray/40 bg-white/70"
      }`}
    >
      {image ? (
        /* Real photo */
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        /* Placeholder body */
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-warm-gray/80 pb-10">
          <ImagePlus size={28} className="opacity-60" />
          <span className="text-xs font-medium">Image Placeholder</span>
        </div>
      )}

      {/* Title bar — always visible */}
      <div className="absolute bottom-0 inset-x-0 bg-charcoal/85 text-white px-4 py-3">
        <h4 className="font-serif text-sm md:text-base font-bold leading-snug text-center">
          {title}
        </h4>
      </div>

      {/* Description panel — slides up from the bottom on hover. Long content
          scrolls inside the panel; once it reaches the end the scroll chains to
          the page (no overscroll-contain, so the wheel is never trapped). */}
      <div
        className={`absolute inset-x-0 bottom-0 h-full bg-maroon/95 text-white px-5 py-4 md:px-6 md:py-4 transition-transform duration-500 ease-out overflow-y-auto flex flex-col ${
          open ? "translate-y-0" : "translate-y-full group-hover:translate-y-0"
        }`}
      >
        {/* my-auto centers short content and still lets long content scroll from the top */}
        <div className="my-auto">
          <h4 className="font-serif text-lg font-bold mb-3">{title}</h4>
          <p className="text-white/85 text-sm leading-relaxed">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}
