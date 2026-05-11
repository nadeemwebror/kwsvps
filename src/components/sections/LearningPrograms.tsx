"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GALLERY_ITEMS } from "@/lib/constants";

const programs = [
  "Foundation School",
  "Preparatory School",
  "Middle School",
  "Senior School",
  "Visual Arts",
  "Performing Arts",
  "Sports & Physical Education",
  "Digital Literacy & Innovation",
  "Special Education Program",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function LearningPrograms() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-maroon italic">
            Our Learning Programs
          </h2>
        </motion.div>

        {/* 3-column grid of image cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {programs.map((program, idx) => {
            const img = GALLERY_ITEMS[idx % GALLERY_ITEMS.length]?.image;
            return (
              <motion.div key={program} variants={itemVariants}>
                <Link href="/academics">
                  <div className="group rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer">
                    {/* Image area */}
                    <div
                      className="h-48 bg-cover bg-center"
                      style={{
                        backgroundImage: img
                          ? `url(${img})`
                          : "linear-gradient(135deg, #6B6B6B 0%, #2D2D2D 100%)",
                      }}
                    />
                    {/* Dark label bar */}
                    <div className="bg-charcoal px-5 py-4">
                      <h3 className="font-serif text-lg font-semibold text-white italic">
                        {program}
                      </h3>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
