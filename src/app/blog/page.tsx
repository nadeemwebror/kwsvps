"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, ArrowRight, Clock } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { BLOGS } from "@/lib/constants";

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Our"
        highlight="Blog"
        subtitle="Stories, insights, and expert advice from the Khaitan World School community."
        breadcrumb="Blog"
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* Featured post */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-0 bg-cream rounded-3xl overflow-hidden mb-16 group"
          >
            <div className="h-64 md:h-auto relative overflow-hidden">
              <Image
                src={BLOGS[0].image}
                alt={BLOGS[0].title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <span className="text-maroon text-xs font-semibold tracking-wider uppercase">{BLOGS[0].category}</span>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-charcoal mt-3 mb-4 group-hover:text-maroon transition-colors">
                {BLOGS[0].title}
              </h2>
              <p className="text-warm-gray leading-relaxed mb-6">{BLOGS[0].excerpt}</p>
              <div className="flex items-center gap-4 text-sm text-warm-gray mb-6">
                <span className="flex items-center gap-1"><Calendar size={14} /> {BLOGS[0].date}</span>
                <span className="flex items-center gap-1"><Clock size={14} /> {BLOGS[0].readTime}</span>
              </div>
              <Link
                href={BLOGS[0].slug}
                className="inline-flex items-center gap-2 text-maroon font-semibold hover:gap-3 transition-all"
              >
                Read Full Article <ArrowRight size={16} />
              </Link>
            </div>
          </motion.article>

          {/* Blog grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOGS.slice(1).map((blog, i) => (
              <motion.article
                key={blog.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 group"
              >
                <div className="h-48 relative overflow-hidden">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-maroon text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {blog.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-warm-gray mb-3">
                    <span className="flex items-center gap-1"><Calendar size={12} /> {blog.date}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {blog.readTime}</span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-charcoal mb-3 group-hover:text-maroon transition-colors line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-warm-gray text-sm leading-relaxed line-clamp-3 mb-4">
                    {blog.excerpt}
                  </p>
                  <Link
                    href={blog.slug}
                    className="inline-flex items-center gap-1 text-maroon font-semibold text-sm hover:gap-2 transition-all"
                  >
                    Read More <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
