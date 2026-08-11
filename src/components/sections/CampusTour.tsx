"use client";

import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

export default function CampusTour() {
  return (
    <section className="py-14 bg-light-gray">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-8"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal tracking-tight">
            Infra &ndash; The Third <span className="text-maroon">Teacher</span>
          </h2>
        </motion.div>

        {/* Full-width video */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="rounded-2xl overflow-hidden shadow-lg mb-10"
        >
          {/* referrerPolicy is load-bearing — see the note on the chairman's
              message embed. Without it the host's `Referrer-Policy: same-origin`
              strips the Referer and YouTube fails with Error 153. */}
          <iframe
            src="https://www.youtube.com/embed/5IrjLq04KFM"
            title="Khaitan World School Campus Tour"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="w-full aspect-video"
          />
        </motion.div>

        {/* Schedule a Visit — Calendly CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" as const }}
          className="bg-[#faf7f2] rounded-2xl px-10 py-7 md:px-14 md:py-9 text-center"
        >
          <Calendar size={40} className="text-maroon mx-auto mb-4" />
          <h3 className="font-heading text-3xl md:text-4xl font-bold text-charcoal mb-3">
            Join Us for a Tour
          </h3>
          <p className="text-warm-gray text-lg max-w-2xl mx-auto mb-8">
            Tours are available daily by appointment during the school year.
            Come experience our campus and see what makes KWS special.
          </p>
          <a
            href="https://calendly.com/admission-khaitanworld/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-maroon text-white text-sm font-bold tracking-widest uppercase px-10 py-4 rounded hover:bg-maroon-dark transition-colors"
          >
            <Calendar size={18} />
            Schedule a Visit
          </a>
        </motion.div>
      </div>
    </section>
  );
}
