"use client";

import { motion } from "framer-motion";
import SidebarNav from "@/components/ui/SidebarNav";
import { SHOW_LIFE_SIDEBAR } from "@/lib/constants";

const sidebarLinks = [
  { label: "Spotlight", href: "/spotlight" },
  { label: "PR News", href: "/news" },
  { label: "Newsletters", href: "/newsletters" },
  { label: "Gallery", href: "/gallery" },
  { label: "Enrichment Clubs", href: "/enrichment-clubs" },
  { label: "Well-being", href: "/wellbeing" },
];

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
      <section className="relative w-full h-[calc(100vh-88px)] flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/assets/sports_gallery1.jpg)" }}
          role="img"
          aria-label="Khaitan World School students straining together in a tug-of-war on the field during the National Sports Day celebration"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.5) 70%, rgba(0,0,0,0.7) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            PR News
          </motion.h1>
        </div>
      </section>

      {/* ══════ SIDEBAR + CONTENT LAYOUT ══════ */}
      <section className="bg-light-gray py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar */}
            {SHOW_LIFE_SIDEBAR && (
              <div className="w-full lg:w-80 shrink-0">
                <SidebarNav
                  title="Life @KWS"
                  links={sidebarLinks}
                  ctaLabel="Schedule a Visit"
                  ctaHref="/contact"
                />
              </div>
            )}

            {/* Content */}
            <div className="flex-1 min-w-0">
              {/* Intro */}
              <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm mb-12">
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
              <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm mb-12">
                <motion.div {...fadeUp} className="text-center mb-14">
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
