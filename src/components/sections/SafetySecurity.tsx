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
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Heading */}
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-8">
            Safety and <span className="text-maroon italic">Security</span>
          </h2>

          {/* Content */}
          <div className="bg-cream rounded-2xl p-8 md:p-12 shadow-sm">
            <p className="text-lg leading-relaxed text-warm-gray mb-6">
              At Khaitan World School, the safety and security of our students is our highest priority. We maintain a secure and nurturing environment through comprehensive safety protocols and continuous vigilance.
            </p>

            <p className="text-lg leading-relaxed text-warm-gray mb-6">
              Our state-of-the-art campus is equipped with a 24/7 CCTV surveillance system that covers all areas, ensuring constant monitoring and swift response to any concerns. All entry and exit points are meticulously controlled with secure access systems, and our trained security personnel maintain a vigilant presence throughout the campus.
            </p>

            <p className="text-lg leading-relaxed text-warm-gray mb-6">
              Regular evacuation drills, fire safety training, and disaster management protocols are conducted to ensure our students and staff are well-prepared for any emergency situation. We follow strict health and hygiene standards, with regular sanitization of classrooms and common areas.
            </p>

            <p className="text-lg leading-relaxed text-warm-gray">
              Our counseling and welfare team is always available to support the emotional and psychological well-being of our students, creating a safe space where they can express their concerns and seek guidance whenever needed.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
