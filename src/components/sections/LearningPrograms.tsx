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
    <section className="py-24 bg-light-gray">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal tracking-tight">
            Our Learning <span className="text-maroon">Programs</span>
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
                  <div className="group relative rounded-xl overflow-hidden img-hover-pop cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300">
                    {/* Image area */}
                    <div
                      className="h-52 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                      style={{
                        backgroundImage: img
                          ? `url(${img})`
                          : "linear-gradient(135deg, #6B6B6B 0%, #2D2D2D 100%)",
                      }}
                    />
                    {/* Title overlay — bottom center with drop shadow */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-5 py-5 text-center">
                      <h3 className="font-heading text-lg font-semibold text-white drop-shadow-lg">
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
