"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { PRINCIPAL_IMAGE } from "@/lib/constants";

const highlights = [
  "Flexible, dynamic and outcome-driven teaching",
  "Authentic evidence for learning and progression",
  "Child-centered holistic development approach",
  "Innovation and technology-integrated curriculum",
];

export default function Approach() {
  return (
    <section className="py-14 bg-light-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/5]">
              <Image
                src={PRINCIPAL_IMAGE}
                alt="Principal - Khaitan World School"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative border */}
            <div className="absolute -bottom-4 -right-4 w-full h-full rounded-3xl border-2 border-gold/30 -z-10" />
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeading
              subtitle="Our Philosophy"
              title="Our"
              highlight="Approach"
              description="At Khaitan World School, we follow a flexible, dynamic and outcome-driven approach, providing authentic evidence for learning and progression for all our learners. We want our children to enjoy learning."
              align="left"
            />

            <div className="space-y-4 mt-8">
              {highlights.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#faf7f2] transition-colors"
                >
                  <CheckCircle size={20} className="text-maroon mt-0.5 shrink-0" />
                  <p className="text-charcoal">{item}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href="/about"
                className="inline-flex items-center gap-2 text-maroon font-semibold hover:gap-3 transition-all"
              >
                Learn more about our approach →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
