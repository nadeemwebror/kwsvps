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
          className="flex flex-wrap gap-6"
        >
          {programs.filter((value)=> value.isHomeVisible != false).map((program) => (
            <motion.div
              key={program.slug}
              variants={itemVariants}
              className="min-w-0 [flex:1_1_100%] md:[flex:1_1_40%] lg:[flex:1_1_28%] lg:hover:[flex:3.2_1_28%] transition-all duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)]"
            >
              <Link href={`/academics/${program.slug}`} className="block h-full">
                <div className="group relative rounded-xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300">
                  {/* Image area */}
                  <div
                    className="h-72 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url(${program.heroImage})` }}
                  />

                  {/* Slim maroon strip — title + class range */}
                  <div className="absolute inset-x-0 bottom-0 bg-charcoal/40 backdrop-blur-[2px] px-5 py-1.5 text-center transition-opacity duration-300 group-hover:opacity-0">
                    <h3 className="font-heading text-base font-semibold text-white drop-shadow-lg">
                      {program.title}
                    </h3>
                    {program.classRange && (
                      <p className="text-white/90 text-[11px] font-semibold leading-tight">
                        {program.classRange}
                      </p>
                    )}
                  </div>

                  {/* Hover state — darkened image with centered content:
                      title drops in from the top, the program's
                      cardDescription (same copy as the academics page cards)
                      rises in from the bottom */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <h3 className="font-heading text-white text-2xl font-semibold drop-shadow-lg -translate-y-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      {program.title}
                    </h3>
                    <p className="text-white/90 text-sm leading-relaxed drop-shadow mt-3 translate-y-6 opacity-0 transition-all duration-500 delay-100 group-hover:translate-y-0 group-hover:opacity-100">
                      {program.cardDescription}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
          {/* Invisible spacer — keeps the two cards in the last lg row at
              one-third width so they match the grid above */}
          <div aria-hidden className="hidden lg:block min-w-0 [flex:1_1_28%]" />
        </motion.div>
      </div>
    </section>
  );
}
