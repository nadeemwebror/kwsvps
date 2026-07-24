"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import PostCard, { type PostCardItem } from "@/components/ui/PostCard";

/*
 * "News Corner" — four latest stories. Shares its card shell and section
 * chrome with UpcomingEvents so the two rows read as one system.
 */

export type NewsItem = PostCardItem;

// TODO: sample copy — wire up to the published posts feed (/news)
const SAMPLE_NEWS: NewsItem[] = [
  {
    title: "Samvaad 2026 for the Foundation Years",
    excerpt:
      "Samvaad — literally 'a meaningful dialogue' — brought parents and educators together for a morning of...",
    day: "13",
    month: "JUL 2026",
  },
  {
    title: "Articulate 2026",
    excerpt:
      "Our first art festival filled the atrium with colour, as young artists showed the work of a whole term...",
    day: "10",
    month: "JUL 2026",
  },
  {
    title: "Bringing Stories to Life",
    excerpt:
      "On 7th and 8th July, the Nursery and Kindergarten classrooms turned into puppet theatres for...",
    day: "08",
    month: "JUL 2026",
  },
  {
    title: "A Joyful Welcome Back to School",
    excerpt:
      "To welcome our children back after the summer break, every classroom opened with a story, a song and...",
    day: "08",
    month: "JUL 2026",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function NewsCorner({
  items = SAMPLE_NEWS,
  viewAllHref = "/news",
}: {
  items?: NewsItem[];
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
            News <span className="text-maroon">Corner</span>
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
              label="News"
              index={i}
              fallbackHref={viewAllHref}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
