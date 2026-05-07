"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { BLOGS } from "@/lib/constants";

export default function BlogPreview() {
  return (
    <section className="py-24 bg-light-gray">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          subtitle="Insights & Stories"
          title="Life @"
          highlight="Khaitan"
          description="Explore stories, insights, and tips from our vibrant school community."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {BLOGS.map((blog, i) => (
            <motion.article
              key={blog.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100"
            >
              {/* Image */}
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
                <div className="flex items-center gap-2 text-warm-gray text-xs mb-3">
                  <Calendar size={12} />
                  {blog.date}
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

        <div className="text-center mt-12">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 border-2 border-maroon text-maroon font-semibold px-8 py-3 rounded-full hover:bg-maroon hover:text-white transition-all"
          >
            View All Articles <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
