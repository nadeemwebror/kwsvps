"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ImagePlus } from "lucide-react";

/*
 * "News Corner" — laid out like the reference (stepbystep.school): title left,
 * View All right, then four bare cards — square image with a NEWS label over
 * it, gold headline, excerpt, and the date as plain text underneath.
 */

export type NewsItem = {
  title: string;
  excerpt: string;
  /** Written out in full, e.g. "13 July, 2026" */
  date: string;
  href?: string;
  image?: string;
};

// TODO: sample copy — wire up to the published posts feed (/news)
const SAMPLE_NEWS: NewsItem[] = [
  {
    title: "Samvaad 2026 for the Foundation Years",
    excerpt:
      "Samvaad — literally 'a meaningful dialogue' — brought parents and educators together for a morning of...",
    date: "13 July, 2026",
  },
  {
    title: "Articulate 2026",
    excerpt:
      "Our first art festival filled the atrium with colour, as young artists showed the work of a whole term...",
    date: "10 July, 2026",
  },
  {
    title: "Bringing Stories to Life",
    excerpt:
      "On 7th and 8th July, the Nursery and Kindergarten classrooms turned into puppet theatres for...",
    date: "8 July, 2026",
  },
  {
    title: "A Joyful Welcome Back to School",
    excerpt:
      "To welcome our children back after the summer break, every classroom opened with a story, a song and...",
    date: "8 July, 2026",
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
    <section className="bg-[#F2ECE2] py-10 md:py-12">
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
                    News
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
