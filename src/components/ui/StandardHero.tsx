"use client";

import { motion } from "framer-motion";
import { ImagePlus } from "lucide-react";

interface StandardHeroProps {
  title: string;
  subtitle?: string;
  /** Background photo — shows the standard image placeholder until set */
  image?: string;
  /**
   * How much to darken the photo. "flat" is the light wash every hero uses;
   * "gradient" deepens towards the bottom and is for photos that are bright
   * where the title sits, which would otherwise wash the text out.
   */
  scrim?: "flat" | "gradient";
}

/** Site-standard page hero: full-height image (or placeholder) with the title bottom-left. */
export default function StandardHero({
  title,
  subtitle,
  image,
  scrim = "flat",
}: StandardHeroProps) {
  return (
    <section className="relative w-full h-hero flex items-end">
      {image ? (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${image}')` }}
          role="img"
          aria-label={`${title} — Khaitan World School`}
        />
      ) : (
        <div className="absolute inset-0 bg-charcoal flex flex-col items-center justify-center gap-2 text-white/50">
          <ImagePlus size={40} className="opacity-70" />
          <span className="text-sm font-medium">Image Placeholder</span>
        </div>
      )}
      {scrim === "gradient" ? (
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.38) 55%, rgba(0,0,0,0.72) 100%)",
          }}
        />
      ) : (
        <div className="absolute inset-0 bg-black/8" />
      )}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className={`text-white font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight ${
            scrim === "gradient" ? "drop-shadow-lg" : ""
          }`}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
