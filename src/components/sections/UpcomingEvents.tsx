"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import PostCard, { type PostCardItem } from "@/components/ui/PostCard";

/*
 * "Upcoming Events" — same section chrome, card shell and white background
 * as NewsCorner, so the two rows read as one system.
 */

export type EventItem = PostCardItem;

// TODO: sample copy — replace with the real event calendar
const SAMPLE_EVENTS: EventItem[] = [
  {
    title: "Grandparents' Day",
    excerpt:
      "A morning of songs, stories and shared memories, as our youngest learners welcome their grandparents into the classroom for...",
    day: "08",
    month: "AUG 2026",
  },
  {
    title: "Foundation Sports Carnival",
    excerpt:
      "Races, relays and plenty of cheering — a whole day built around movement, teamwork and the joy of taking part for...",
    day: "22",
    month: "AUG 2026",
  },
  {
    title: "Open House for Parents",
    excerpt:
      "A guided walk through the campus and a conversation with our educators about how learning is planned across...",
    day: "05",
    month: "SEP 2026",
  },
  {
    title: "Annual Day: Rangmanch",
    excerpt:
      "The whole school takes the stage for an evening of music, dance and theatre, with every child part of the...",
    day: "19",
    month: "SEP 2026",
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
    <section className="bg-white py-16 md:py-20">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <PostCard
              key={item.title}
              item={item}
              label="Event"
              index={i}
              fallbackHref={viewAllHref}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
