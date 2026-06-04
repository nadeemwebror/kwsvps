"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function AdmissionCTA() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.p
          {...fadeUp}
          className="text-maroon text-sm font-bold tracking-[0.25em] uppercase mb-6"
        >
          Admissions
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
          className="font-serif italic text-charcoal text-xl md:text-2xl lg:text-[1.7rem] leading-relaxed mb-10"
        >
          Our nurturing environment, guided by dedicated faculty accomplished in
          their fields, creates the ideal setting for every child&apos;s academic
          growth, character building, and success.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" as const }}
          className="flex flex-wrap justify-center gap-0"
        >
          <Link
            href="/contact"
            className="bg-maroon text-white text-xs font-bold tracking-[0.2em] uppercase px-10 py-4 hover:bg-maroon-dark transition-colors"
          >
            Inquire
          </Link>
          <Link
            href="/admissions#enquiry"
            className="bg-maroon text-white text-xs font-bold tracking-[0.2em] uppercase px-10 py-4 border-x border-white/30 hover:bg-maroon-dark transition-colors"
          >
            Register Now
          </Link>
          <Link
            href="/contact#find-us"
            className="bg-maroon text-white text-xs font-bold tracking-[0.2em] uppercase px-10 py-4 hover:bg-maroon-dark transition-colors"
          >
            Tour
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
