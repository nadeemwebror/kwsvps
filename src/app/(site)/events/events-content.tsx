"use client";

import { motion } from "framer-motion";
import HeroBackground from "@/components/ui/HeroBackground";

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
      {/* ══════ HERO ══════
          Unlike the photographic heroes elsewhere on the site, this one is a
          designed banner that already carries the words "Upcoming Events". So
          there is no white overlay title and no darkening scrim: the title
          would have printed the phrase a second time — in white, over the
          artwork's near-white background — and the scrim exists only to keep
          such a title legible. The heading stays in the markup for screen
          readers and search engines, which cannot read type baked into a JPEG. */}
      <section className="relative w-full aspect-square overflow-hidden md:aspect-auto md:h-hero">
        <HeroBackground
          src="/assets/events-hero.jpg"
          alt=""
        />
        <h1 className="sr-only">Upcoming Events</h1>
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
