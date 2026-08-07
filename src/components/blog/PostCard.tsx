"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import type { CardPost } from "@/lib/posts";

export function PostCard({
  post,
  index = 0,
  showReadMore = true,
}: {
  post: CardPost;
  index?: number;
  /** The title and cover photo stay linked either way — this only drops the
      explicit call to action, for rows that read as a summary strip. */
  showReadMore?: boolean;
}) {
  const href = `${post.basePath}/${post.slug}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group bg-[#faf7f2] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 border border-gray-100"
    >
      {/* No cover photo — the card starts straight at the text. */}
      {post.coverImage && (
        <Link href={href}>
          <div className="h-48 relative overflow-hidden">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            {!post.isEvent && (
              <div className="absolute top-4 left-4">
                <span className="bg-maroon text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {post.category}
                </span>
              </div>
            )}
          </div>
        </Link>
      )}

      <div className="px-6 py-4">
        <div className="flex items-center gap-3 text-xs text-warm-gray mb-3">
          {/* The badge normally sits on the photo — without one it moves here
              so the category is still shown. Events skip it entirely: the row
              or page they appear in already names the wing, so the badge only
              repeated it and crowded out the date. */}
          {!post.coverImage && !post.isEvent && (
            <span className="bg-maroon text-white font-semibold px-3 py-1 rounded-full">
              {post.category}
            </span>
          )}
          {post.date && (
            <span className="flex items-center gap-1">
              <Calendar size={12} /> {post.date}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Clock size={12} /> {post.readTime}
          </span>
        </div>
        <h3 className="font-serif text-lg font-bold text-charcoal mb-3 group-hover:text-maroon transition-colors line-clamp-2">
          <Link href={href}>{post.title}</Link>
        </h3>
        <p
          className={`text-warm-gray text-sm leading-relaxed line-clamp-3 ${
            showReadMore ? "mb-4" : ""
          }`}
        >
          {post.excerpt}
        </p>
        {showReadMore && (
          <Link
            href={href}
            className="inline-flex items-center gap-1 text-maroon font-semibold text-sm hover:gap-2 transition-all"
          >
            Read More <ArrowRight size={14} />
          </Link>
        )}
      </div>
    </motion.article>
  );
}

export function FeaturedPost({ post }: { post: CardPost }) {
  const href = `${post.basePath}/${post.slug}`;
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`grid gap-0 bg-[#faf7f2] rounded-3xl overflow-hidden mb-10 group ${
        /* Without a photo there is no second column to fill. */
        post.coverImage ? "md:grid-cols-2" : ""
      }`}
    >
      {post.coverImage && (
        <Link href={href} className="h-64 md:h-auto relative overflow-hidden block">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            sizes="(max-width: 767px) 100vw, 50vw"
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </Link>
      )}
      <div className="px-8 py-6 md:px-12 md:py-8 flex flex-col justify-center">
        <span className="text-maroon text-xs font-semibold tracking-wider uppercase">
          {post.category}
        </span>
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-charcoal mt-3 mb-4 group-hover:text-maroon transition-colors">
          <Link href={href}>{post.title}</Link>
        </h2>
        <p className="text-warm-gray leading-relaxed mb-6">{post.excerpt}</p>
        <div className="flex items-center gap-4 text-sm text-warm-gray mb-6">
          {post.date && (
            <span className="flex items-center gap-1">
              <Calendar size={14} /> {post.date}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Clock size={14} /> {post.readTime}
          </span>
        </div>
        <Link
          href={href}
          className="inline-flex items-center gap-2 text-maroon font-semibold hover:gap-3 transition-all"
        >
          Read Full Article <ArrowRight size={16} />
        </Link>
      </div>
    </motion.article>
  );
}
