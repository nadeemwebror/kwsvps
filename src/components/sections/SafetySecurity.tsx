"use client";

import { motion } from "framer-motion";

export default function SafetySecurity() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center"
        >
          {/* Heading */}
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-maroon/80 italic mb-10">
            Safety and Security
          </h2>

          {/* Single paragraph, plain on white */}
          <p className="text-lg leading-relaxed text-warm-gray max-w-3xl mx-auto">
            At Khaitan World School, the safety and security of our students is our highest priority.
            Our state-of-the-art campus features 24/7 CCTV surveillance, secure access-controlled
            entry points, trained security personnel, and comprehensive emergency protocols including
            regular evacuation drills and fire safety training. We maintain strict health and hygiene
            standards with regular sanitization, and our dedicated counseling team ensures the
            emotional well-being of every student in a safe, nurturing environment.
          </p>
        </motion.div>

        {/* Spacer for potential video area below */}
        <div className="h-16" />
      </div>
    </section>
  );
}
