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

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function ChairmanMessagePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full h-[85vh] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://khaitanworld.com/wp-content/uploads/2024/12/aniup1.jpg)",
          }}
          role="img"
          aria-label="Chairman Anirudh Khaitan"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            CHAIRMAN&apos;S MESSAGE
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" as const }}
            className="text-white/90 text-lg max-w-2xl mt-4"
          >
            A vision for holistic education from our Chairman, Anirudh Khaitan.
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
              <motion.div
                {...fadeUp}
                className="bg-cream rounded-2xl p-8 md:p-12"
              >
                <div className="flex flex-col md:flex-row gap-10">
                  {/* Portrait */}
                  <div className="md:w-72 shrink-0">
                    <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="https://khaitanworld.com/wp-content/uploads/2024/10/ourteam4.jpg"
                        alt="Anirudh Khaitan — Chairman"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-charcoal mt-6">
                      Anirudh Khaitan
                    </h3>
                    <p className="text-warm-gray text-sm">Chairman</p>
                  </div>

                  {/* Message */}
                  <div className="flex-1 space-y-5 text-warm-gray leading-relaxed">
                    <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mb-6">
                      Chairman&apos;s <span className="text-maroon">Message</span>
                    </h2>

                    <p>
                      Education, at its heart, is not merely about securing a job
                      or passing an examination. It is about becoming a wholesome
                      person — someone who thinks critically, acts compassionately,
                      and lives with purpose. This conviction has guided the
                      Khaitan family&apos;s commitment to education for over fifty
                      years.
                    </p>

                    <p>
                      Across our network of schools we have had the privilege of
                      nurturing more than 22,000 children from every corner of
                      India. Each campus reflects our enduring belief that a school
                      must do far more than deliver textbooks; it must ignite
                      curiosity and cultivate character.
                    </p>

                    <p>
                      Khaitan World School was born out of a desire to bring an
                      internationally-minded curriculum to Ghaziabad — a city
                      brimming with ambition and talent. We envisioned a campus
                      where global best practices meet Indian values, where
                      students learn to navigate an interconnected world while
                      staying rooted in their heritage.
                    </p>

                    <p>
                      Technology and the fourth industrial revolution are not
                      distant forces; they are already reshaping the way our
                      children will live and work. At KWS we embrace this reality
                      by weaving digital literacy, design thinking, and innovation
                      into everyday learning. Our students are not passive
                      consumers of information — they are creators and
                      collaborators.
                    </p>

                    <p>
                      We are moving beyond the traditional buckets of science,
                      commerce, and humanities. The future belongs to those who can
                      connect disciplines, ask bold questions, and adapt with
                      resilience. KWS is designed to produce creative,
                      collaborative thinkers who are kind and emotionally
                      resilient.
                    </p>

                    <p>
                      I invite you to walk through our campus, meet our educators,
                      and see first-hand the environment we have built. Together,
                      let us shape a generation that leads with integrity and
                      transforms the world for the better.
                    </p>

                    <p className="font-serif text-charcoal font-semibold pt-4">
                      — Anirudh Khaitan
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Video Section */}
              <motion.div
                {...fadeUp}
                className="mt-12"
              >
                <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-lg">
                  <iframe
                    src="https://www.youtube.com/embed/I1l1sEdt9Ws"
                    title="Anirudh Khaitan Introduction — Chairman, Khaitan World School"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
