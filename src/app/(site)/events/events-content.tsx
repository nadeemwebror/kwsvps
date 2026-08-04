"use client";

import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

/**
 * Chrome for the /events listing — hero and intro band, matching the /news
 * page. The listing itself is rendered by the server page and passed in.
 */
export default function EventsContent({
  eventsSection,
}: {
  eventsSection: React.ReactNode;
}) {
  return (
    <>
      {/* ══════ HERO ══════ */}
      <section className="relative w-full h-hero flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/assets/openday7.jpg)" }}
          role="img"
          aria-label="Khaitan World School families gathered on campus for an open day"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.03) 0%, rgba(0,0,0,0.22) 70%, rgba(0,0,0,0.38) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="text-white font-bold text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight"
          >
            Upcoming Events
          </motion.h1>
        </div>
      </section>

      <section className="bg-light-gray py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-10">
            <div className="flex-1 min-w-0">
              <div className="bg-[#faf7f2] rounded-2xl px-8 py-6 md:px-10 md:py-7 shadow-sm mb-8">
                <div className="max-w-3xl mx-auto text-center">
                  <motion.h2
                    {...fadeUp}
                    className="font-heading text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-4"
                  >
                    What&apos;s coming up at{" "}
                    <span className="text-maroon">Khaitan.</span>
                  </motion.h2>
                  <motion.p
                    {...fadeUp}
                    className="text-warm-gray text-base md:text-lg leading-relaxed"
                  >
                    Assemblies, carnivals, open houses and celebrations across
                    the Foundation, Junior and Senior years — everything on the
                    calendar, soonest first.
                  </motion.p>
                </div>
              </div>

              <div className="bg-[#faf7f2] rounded-2xl px-8 py-6 md:px-10 md:py-7 shadow-sm">
                {eventsSection}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
