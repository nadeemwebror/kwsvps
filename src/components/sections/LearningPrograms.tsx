"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SectionHeading from "../ui/SectionHeading";

const programs = [
  "Foundation School",
  "Preparatory School",
  "Middle School",
  "Senior School",
  "Visual Arts",
  "Performing Arts",
  "Sports & Physical Education",
  "Digital Literacy & Innovation",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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
        <SectionHeading
          title="Our Learning"
          highlight="Programs"
          description="A comprehensive range of academic and co-curricular programs designed to nurture every aspect of your child's development."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {programs.map((program) => (
            <motion.div key={program} variants={itemVariants}>
              <Link href="/academics">
                <div className="group h-40 bg-charcoal rounded-2xl p-6 flex items-center justify-center cursor-pointer overflow-hidden relative shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                  {/* Gradient background on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-maroon to-charcoal opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <h3 className="font-serif text-center text-xl font-bold text-white italic relative z-10 group-hover:scale-105 transition-transform duration-300">
                    {program}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
