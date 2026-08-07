"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PostCard } from "@/components/blog/PostCard";
import type { CardPost } from "@/lib/posts";

/*
 * "Upcoming Events" — events are published without a cover photo, so the row
 * uses the same text-only card as the /events listing rather than NewsCorner's
 * photo card, which would be all image placeholder.
 */

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function UpcomingEvents({
  items,
  viewAllHref = "/events",
  showViewAll = true,
}: {
  items: CardPost[];
  viewAllHref?: string;
  /** Hidden when there is nothing beyond the cards already on screen. */
  showViewAll?: boolean;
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
          {showViewAll && (
            <Link
              href={viewAllHref}
              className="shrink-0 bg-maroon hover:bg-maroon-dark text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-colors"
            >
              View All
            </Link>
          )}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((post, i) => (
            <PostCard key={post.slug} post={post} index={i} showReadMore={false} />
          ))}
        </div>
      </div>
    </section>
  );
}
