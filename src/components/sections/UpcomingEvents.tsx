"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ImagePlus } from "lucide-react";

/*
 * "Upcoming Events" — same card and grid as NewsCorner (so the cards are the
 * same size in both rows); only the label and the date differ.
 */

export type EventItem = {
  title: string;
  excerpt: string;
  /** Written out in full, e.g. "8 August, 2026" */
  date: string;
  href?: string;
  image?: string;
};

// TODO: sample copy — replace with the real event calendar
const SAMPLE_EVENTS: EventItem[] = [
  {
    title: "Grandparents' Day",
    excerpt:
      "A morning of songs, stories and shared memories, as our youngest learners welcome their grandparents into the classroom for...",
    date: "8 August, 2026",
  },
  {
    title: "Foundation Sports Carnival",
    excerpt:
      "Races, relays and plenty of cheering — a whole day built around movement, teamwork and the joy of taking part for...",
    date: "22 August, 2026",
  },
  {
    title: "Open House for Parents",
    excerpt:
      "A guided walk through the campus and a conversation with our educators about how learning is planned across...",
    date: "5 September, 2026",
  },
  {
    title: "Annual Day: Rangmanch",
    excerpt:
      "The whole school takes the stage for an evening of music, dance and theatre, with every child part of the...",
    date: "19 September, 2026",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function UpcomingEvents({
  items = SAMPLE_EVENTS,
  viewAllHref = "/news",
}: {
  items?: EventItem[];
  viewAllHref?: string;
}) {
  if (items.length === 0) return null;

  return (
    <section className="bg-[#faf7f2] py-10 md:py-12">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          {...fadeUp}
          className="flex items-center justify-between gap-6 mb-10"
        >
          <h2 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight">
            Upcoming <span className="text-maroon">Events</span>
          </h2>
          <Link
            href={viewAllHref}
            className="shrink-0 bg-maroon hover:bg-maroon-dark text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-colors"
          >
            View All
          </Link>
        </motion.div>

        {/* Four-column grid like the news row, so the cards match in size */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {items.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: i * 0.08,
                ease: "easeOut" as const,
              }}
              className="group"
            >
              <Link href={item.href ?? viewAllHref} className="block">
                <div className="relative aspect-[4/3] overflow-hidden bg-light-gray">
                  {item.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-warm-gray/70">
                      <ImagePlus size={32} className="opacity-70" />
                      <span className="text-xs font-medium">
                        Image Placeholder
                      </span>
                    </div>
                  )}
                  {/* Scrim so the label stays legible over any photo */}
                  <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/45 to-transparent" />
                  <span className="absolute top-4 left-4 text-white text-[11px] font-medium tracking-[0.28em] uppercase">
                    Event
                  </span>
                </div>

                <h3 className="font-serif text-gold text-xl leading-snug mt-6 group-hover:text-maroon transition-colors">
                  {item.title}
                </h3>
                <p className="font-serif text-charcoal text-[0.95rem] leading-relaxed mt-6">
                  {item.excerpt}
                </p>
                <p className="font-serif text-charcoal text-[0.95rem] mt-6">
                  {item.date}
                </p>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
