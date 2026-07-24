"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ImagePlus } from "lucide-react";

/*
 * Shared card for the News Corner and Upcoming Events rows — same shell for
 * both so the two sections read as one system: image with a maroon label
 * chip and a date badge, then title and excerpt on a white card.
 */

export type PostCardItem = {
  title: string;
  excerpt: string;
  /** Big number on the date badge, e.g. "08" */
  day: string;
  /** Line under the number, e.g. "AUG 2026" */
  month: string;
  href?: string;
  image?: string;
};

export default function PostCard({
  item,
  label,
  index = 0,
  fallbackHref = "/news",
}: {
  item: PostCardItem;
  /** Chip over the image — "News" or "Event" */
  label: string;
  index?: number;
  fallbackHref?: string;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" as const }}
      className="group flex h-full flex-col bg-white rounded-2xl overflow-hidden shadow-sm border border-charcoal/12 hover:shadow-md transition-shadow"
    >
      <Link href={item.href ?? fallbackHref} className="flex h-full flex-col">
        <div className="relative aspect-[4/3] bg-light-gray overflow-hidden">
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
              <span className="text-xs font-medium">Image Placeholder</span>
            </div>
          )}

          <span className="absolute top-4 left-4 bg-maroon rounded px-2.5 py-1 text-white text-[10px] font-semibold tracking-[0.22em] uppercase">
            {label}
          </span>

          <div className="absolute right-4 bottom-4 bg-charcoal/85 backdrop-blur-[2px] text-white text-center rounded-md px-3 py-1.5">
            <span className="block font-heading text-xl font-bold leading-none">
              {item.day}
            </span>
            <span className="block text-[9px] font-semibold tracking-[0.15em] mt-1">
              {item.month}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-serif text-charcoal text-lg font-bold leading-snug group-hover:text-maroon transition-colors">
            {item.title}
          </h3>
          <p className="text-warm-gray text-sm leading-relaxed mt-3">
            {item.excerpt}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}
