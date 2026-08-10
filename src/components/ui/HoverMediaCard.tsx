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
 * content — so the card stops being an overlay altogether: the photo keeps a
 * clean 4:3 frame and the title and copy read as a solid block underneath it.
 * Laying the panel over the photo meant the two fought each other — the copy
 * needed a scrim dark enough to read against, which buried the picture the
 * tile had just downloaded. Stacked, both are fully legible and the copy is
 * never clipped by the frame however long it runs.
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
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl lg:block lg:h-64 ${
        image
          ? "shadow-md"
          : "border-2 border-dashed border-warm-gray/40 bg-white/70"
      }`}
    >
      {/* Image area. Below lg it is a 4:3 block in the flow, so the photo is
          cropped the same on every tile instead of by however long each
          description happens to be. From lg it is pulled out of the flow again
          and fills the whole tile, which the panel then covers on hover. */}
      <div className="relative aspect-4/3 w-full shrink-0 lg:absolute lg:inset-0 lg:aspect-auto lg:w-auto">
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
          /* Placeholder body — the lg padding clears the title bar, which only
             sits over the image at that range */
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-warm-gray/80 lg:pb-10">
            <ImagePlus size={28} className="opacity-60" />
            <span className="text-xs font-medium">Image Placeholder</span>
          </div>
        )}

        {/* Title bar — the resting state at lg. Below lg the block underneath
            carries the title itself, so this would just repeat it. The chevron
            is the only cue that the panel opens, so it shows just where the
            panel is the reveal: at lg, on a coarse pointer. The matching pr
            keeps the centred title from running under it. */}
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

      {/* Description. Below lg it is the block after the photo — taupe, the
          Enquire Now grey, so a column of these tiles reads as photos with
          captions rather than a stack of red panels; flex-1 lets it take the
          slack when a grid row is taller than this card's own copy, so tiles
          in a row still end level.
          From lg it covers the tile and slides up from the bottom on hover;
          long content scrolls inside it, and once it reaches the end the
          scroll chains to the page (no overscroll-contain, so the wheel is
          never trapped). */}
      <div
        className={`flex flex-1 flex-col bg-taupe text-white px-5 py-4 md:px-6 md:py-5 lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-full lg:flex-none lg:overflow-y-auto lg:bg-maroon/95 lg:py-4 lg:transition-transform lg:duration-500 lg:ease-out ${
          open
            ? "lg:translate-y-0"
            : "lg:translate-y-full lg:group-hover:translate-y-0"
        }`}
      >
        {/* my-auto centers short content and still lets long content scroll from the top */}
        <div className="lg:my-auto">
          <h4 className="font-serif text-lg font-bold mb-2 md:mb-3">{title}</h4>
          {/* Full white below lg: at /85 this 14px copy is only 3.9:1 against
              taupe. It clears AA at /85 over the darker maroon panel. */}
          <p className="text-white lg:text-white/85 text-sm leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
