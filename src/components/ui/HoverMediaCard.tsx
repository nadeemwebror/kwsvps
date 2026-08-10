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
 * content — so the tile stops being a fixed-height overlay and becomes a plain
 * card: image, title, then the copy underneath. Nothing to tap, nothing
 * scrolling inside a 224px box.
 *
 * From lg the tile collapses back to the fixed-height image the slide-up panel
 * acts on, so every hover-driven class is lg-gated. The tap/keyboard toggle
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
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white lg:block lg:h-64 lg:bg-transparent ${
        image
          ? "shadow-md"
          : "border-2 border-dashed border-warm-gray/40 lg:bg-white/70"
      }`}
    >
      {/* Image area — fills the tile at lg, a fixed band above the copy below it */}
      <div className="relative h-44 sm:h-52 lg:h-full">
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

        {/* Title bar — always visible. The chevron is the only cue that the
            panel opens, so it shows just where the panel is the reveal: at lg,
            on a coarse pointer. The matching pr keeps the centred title from
            running under it. */}
        <div className="absolute bottom-0 inset-x-0 bg-charcoal/85 text-white px-4 py-3">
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

      {/* Touch/small-screen body — the hover copy, always visible */}
      <div className="px-5 py-4 lg:hidden">
        <p className="text-warm-gray text-[0.95rem] leading-[1.6]">
          {description}
        </p>
      </div>

      {/* Description panel (lg and up) — slides up from the bottom on hover.
          Long content scrolls inside the panel; once it reaches the end the
          scroll chains to the page (no overscroll-contain, so the wheel is
          never trapped). */}
      <div
        className={`hidden lg:flex absolute inset-x-0 bottom-0 h-full bg-maroon/95 text-white px-5 py-4 md:px-6 md:py-4 transition-transform duration-500 ease-out overflow-y-auto flex-col ${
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
