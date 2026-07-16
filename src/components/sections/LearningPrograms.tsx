"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PROGRAMS } from "@/lib/programs";

const programs = PROGRAMS;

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
            <span className="text-maroon">Academics</span>
          </h2>
          <p className="font-serif text-charcoal text-xl md:text-2xl font-bold mt-4">
            One school, every stage of the journey.
          </p>
          <p className="text-warm-gray text-base md:text-lg leading-relaxed max-w-2xl mx-auto mt-3">
            From the foundational years to the senior school, each stage is
            built around where your child is right now, held together by our
            six pillars of excellence.
          </p>
        </motion.div>

        {/* 3-column grid of image cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {programs.filter((value)=> value.isHomeVisible != false).map((program) => (
            <motion.div key={program.slug} variants={itemVariants}>
              <Link href={`/academics/${program.slug}`}>
                <div className="group relative rounded-xl overflow-hidden img-hover-pop cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300">
                  {/* Image area */}
                  <div
                    className="h-52 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url(${program.heroImage})` }}
                  />
                  {/* Title overlay — bottom center with drop shadow */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-5 py-5 text-center">
                    <h3 className="font-heading text-lg font-semibold text-white drop-shadow-lg">
                      {program.title}
                    </h3>
                    {program.classRange && (
                      <span className="inline-block mt-2 rounded-full bg-maroon/15 border border-white/30 backdrop-blur-[1px] px-4 py-1 text-white text-xs font-semibold">
                        {program.classRange}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
