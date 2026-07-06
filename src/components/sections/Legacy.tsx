"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Legacy() {
  return (
    <section className="relative w-full min-h-[620px] md:min-h-[780px] overflow-hidden">
      {/* Background school image */}
      <Image
        src="/assets/kws-school.jpeg"
        alt="Khaitan World School campus"
        fill
        priority={false}
        className="object-cover object-bottom"
        
      />
      
      {/* Text overlaid on top */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-16 md:pt-20 text-center">
        {/* Maroon medallion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="mx-auto mb-8 w-24 h-24 md:w-28 md:h-28 rounded-full bg-maroon ring-4 ring-maroon/25 ring-offset-4 ring-offset-transparent flex flex-col items-center justify-center text-white shadow-lg"
        >
          <span className="font-serif text-2xl md:text-3xl font-bold leading-none">25+</span>
          <span className="text-[9px] md:text-[10px] tracking-[0.3em] uppercase mt-1">Years</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
          className="font-serif text-white font-bold tracking-tight whitespace-nowrap text-[clamp(0.85rem,3.6vw,3rem)]"
          style={{ textShadow: "0 2px 18px rgba(0,0,0,0.45)" }}
        >
          A 25-year tradition of excellence and purpose
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" as const }}
          className="text-white/90 text-base md:text-lg mt-4"
          style={{ textShadow: "0 1px 12px rgba(0,0,0,0.4)" }}
        >
          Rooted in values, nurturing minds and shaping futures.
        </motion.p>
      </div>
    </section>
  );
}
