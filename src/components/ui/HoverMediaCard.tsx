"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ImagePlus } from "lucide-react";

/**
 * Media tile with a visible title and a description overlay revealed on
 * hover. Shows a dashed image placeholder until an `image` path is
 * provided (set per item in src/lib/programs.ts).
 *
 * Below lg there is no hover to reveal that description — and on pages like
 * the wing details or PE's "Learning in Action" it is most of the section's
 * content — so the panel is simply always up there. It sits over the image
 * rather than in a block underneath, sized to its own copy and anchored to the
 * bottom of the tile, which keeps the photo visible above it and costs the
 * card no height beyond the tile itself.
 *
 * From lg the panel goes back to sliding up on hover over a fixed-height
 * image, so every hover-driven class is lg-gated. The tap/keyboard toggle
 * stays for that range, where a touch laptop still has no hover; the chevron
 * hint is shown there only for coarse pointers.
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
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setOpen((v) => !v);
        }
      }}
      role="button"
      tabIndex={0}
      aria-expanded={open}
      className={`group relative grid overflow-hidden rounded-2xl lg:block lg:h-64 ${
        image
          ? "shadow-md"
          : "border-2 border-dashed border-warm-gray/40 bg-white/70"
      }`}
    >
      {/* Ratio floor. This and the panel share one grid cell, so below lg the
          tile is 4:3 wherever the copy fits inside it and gives way only where
          it genuinely cannot — the photo is cropped the same on every tile
          instead of by however long each description happens to be. */}
      <div aria-hidden className="col-start-1 row-start-1 aspect-4/3 lg:hidden" />

      {/* Image area — fills the whole tile at every size */}
      <div className="absolute inset-0">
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

        {/* Title bar — the resting state at lg. Below lg the panel is always up
            and carries the title itself, so this would just repeat it. The
            chevron is the only cue that the panel opens, so it shows just
            where the panel is the reveal: at lg, on a coarse pointer. The
            matching pr keeps the centred title from running under it. */}
        <div className="hidden lg:block absolute bottom-0 inset-x-0 bg-charcoal/85 text-white px-4 py-3">
          <h4 className="font-serif text-sm md:text-base font-bold leading-snug text-center lg:pointer-coarse:pr-6">
            {title}
          </h4>
          <ChevronDown
            size={18}
            aria-hidden="true"
            className={`hidden lg:pointer-coarse:block absolute right-3 top-1/2 -translate-y-1/2 text-white/80 transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
          />
        </div>
      </div>

      {/* Description panel. Below lg it sits at the foot of the tile, as tall
          as its own copy. It is translucent there rather than the solid maroon
          of the hover state: the panel is permanent on a phone, and at /95 a
          description of this length covered the photo outright — the tile
          downloaded an image nobody ever saw. At /80 the photo reads through
          and white text still clears AA against it, even over the brightest
          frames.
          From lg it covers the tile and slides up from the bottom on hover, so
          it can go solid; long content scrolls inside it, and once it reaches
          the end the scroll chains to the page (no overscroll-contain, so the
          wheel is never trapped). */}
      <div
        className={`col-start-1 row-start-1 self-end flex flex-col bg-maroon/80 text-white px-5 py-4 md:px-6 md:py-4 lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-full lg:overflow-y-auto lg:bg-maroon/95 lg:transition-transform lg:duration-500 lg:ease-out ${
          open
            ? "lg:translate-y-0"
            : "lg:translate-y-full lg:group-hover:translate-y-0"
        }`}
      >
        {/* my-auto centers short content and still lets long content scroll from the top */}
        <div className="lg:my-auto">
          <h4 className="font-serif text-lg font-bold mb-3">{title}</h4>
          <p className="text-white/85 text-sm leading-relaxed">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}
