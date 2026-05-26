"use client";

import { motion } from "framer-motion";
import AboutSidebar from "@/components/ui/AboutSidebar";

/* ------------------------------------------------------------------ */
/*  Animation helpers                                                  */
/* ------------------------------------------------------------------ */

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const fadeLeft = {
  initial: { opacity: 0, x: -30 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const fadeRight = {
  initial: { opacity: 0, x: 30 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function OurPurposePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full h-[85vh] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://khaitanworld.com/wp-content/uploads/2024/12/prupose.jpg)",
          }}
          role="img"
          aria-label="Our Purpose — Khaitan World School"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            OUR PURPOSE
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            The vision and mission that drive everything we do at KWS.
          </motion.p>
        </div>
      </section>

      {/* Sidebar + Content */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar */}
            <div className="w-full lg:w-80 shrink-0">
              <AboutSidebar />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              {/* Vision Section — Image Left, Text Right */}
              <div className="flex flex-col md:flex-row gap-10 items-center mb-20">
                <motion.div {...fadeLeft} className="w-full md:w-1/2">
                  <div className="rounded-2xl overflow-hidden shadow-md">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://khaitanworld.com/wp-content/uploads/2022/11/our_vision1.jpg"
                      alt="Our Vision"
                      className="w-full h-80 object-cover"
                    />
                  </div>
                </motion.div>
                <motion.div {...fadeRight} className="w-full md:w-1/2">
                  <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4">
                    Our <span className="text-maroon">Vision</span>
                  </h2>
                  <div className="w-16 h-1 bg-maroon rounded-full mb-6" />
                  <p className="text-warm-gray leading-relaxed text-base">
                    Our vision is to nurture a resilient, responsible and
                    compassionate school community where students, teachers and
                    parents are valued partners in learning. Together, we raise
                    life-long learners who are inspired to become happy, confident
                    and successful change agents.
                  </p>
                </motion.div>
              </div>

              {/* Mission Section — Text Left, Image Right */}
              <div className="flex flex-col md:flex-row-reverse gap-10 items-center">
                <motion.div {...fadeRight} className="w-full md:w-1/2">
                  <div className="rounded-2xl overflow-hidden shadow-md">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://khaitanworld.com/wp-content/uploads/2024/11/emoinner1.jpg"
                      alt="Our Mission"
                      className="w-full h-80 object-cover"
                    />
                  </div>
                </motion.div>
                <motion.div {...fadeLeft} className="w-full md:w-1/2">
                  <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-4">
                    Our <span className="text-maroon">Mission</span>
                  </h2>
                  <div className="w-16 h-1 bg-maroon rounded-full mb-6" />
                  <p className="text-warm-gray leading-relaxed text-base">
                    We are committed to provide quality learning experiences in a
                    caring, inspiring and creative environment. We aspire to enable
                    all learners to recognize and achieve their greatest potential
                    and empower them with the knowledge, skills and attitude they
                    need to become active, responsible and engaged citizens.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
