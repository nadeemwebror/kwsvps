"use client";

import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function NewsContent({
  postsSection,
}: {
  /** Dynamic admin-managed posts listing, rendered by the server page */
  postsSection: React.ReactNode;
}) {
  return (
    <>
      {/* ══════ HERO ══════ */}
      <section className="relative w-full h-hero flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/assets/news-hero.jpg)" }}
          role="img"
          aria-label="Khaitan World School students speaking at a lectern during a school assembly"
        />
        {/* Brightly lit room with a white lectern under the title, so the light
            house wash left the white type barely legible. Weighted to the
            bottom, where the title sits. */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.10) 0%, rgba(0,0,0,0.44) 60%, rgba(0,0,0,0.72) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            News
          </motion.h1>
        </div>
      </section>

      {/* ══════ SIDEBAR + CONTENT LAYOUT ══════ */}
      <section className="bg-light-gray py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-10">
            <div className="flex-1 min-w-0">
              {/* Intro */}
              <div className="bg-[#faf7f2] rounded-2xl px-8 py-6 md:px-10 md:py-7 shadow-sm mb-8">
                <div className="max-w-3xl mx-auto text-center">
                  <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: "easeOut" as const }}
                    className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4"
                  >
                    Latest news, straight from{" "}
                    <span className="text-maroon">campus.</span>
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      delay: 0.1,
                      ease: "easeOut" as const,
                    }}
                    className="text-warm-gray text-base md:text-lg leading-relaxed"
                  >
                    Get updated with Khaitan World School. From sports days and
                    cultural showcases to orientation and wellbeing sessions,
                    here is a running record of what has been happening on
                    campus.
                  </motion.p>
                </div>
              </div>

              {/* Recent Updates */}
              <div className="bg-[#faf7f2] rounded-2xl px-8 py-6 md:px-10 md:py-7 shadow-sm mb-8">
                <motion.div {...fadeUp} className="text-center mb-10">
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4">
                    Recent <span className="text-maroon">updates</span>
                  </h2>
                </motion.div>

                {postsSection}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
