import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, ChevronRight, User } from "lucide-react";
import { PostType } from "@prisma/client";
import {
  asDate,
  formatLongDate,
  formatPostDate,
  type PostWithRelations,
} from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";
import ArticleJsonLd from "@/components/seo/ArticleJsonLd";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

interface PostDetailProps {
  post: PostWithRelations;
  basePath: string;
  sectionLabel: string;
  jsonLdType: "BlogPosting" | "NewsArticle";
}

export default function PostDetail({
  post,
  basePath,
  sectionLabel,
  jsonLdType,
}: PostDetailProps) {
  const path = `${basePath}/${post.slug}`;
  const url = absoluteUrl(path);
  const publishedAt = asDate(post.publishedAt);
  const modifiedAt = asDate(post.updatedAt);

  // Events hide the category badge, matching their cards. Their headline date
  // is the day the event happens, not the day the listing went up — showing
  // publishedAt here contradicted the date on the card that linked in.
  const isEvent = post.type === PostType.EVENT;
  const headerDate = isEvent
    ? formatLongDate(post.eventDate)
    : formatPostDate(post.publishedAt);

  return (
    <article className="bg-light-gray">
      <ArticleJsonLd
        type={jsonLdType}
        url={url}
        headline={post.title}
        description={post.metaDescription || post.excerpt || undefined}
        image={post.ogImage || post.coverImage || undefined}
        datePublished={publishedAt?.toISOString()}
        dateModified={modifiedAt?.toISOString()}
        authorName={post.author?.name ?? undefined}
        siteUrl={absoluteUrl("")}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: absoluteUrl("/") },
          { name: sectionLabel, url: absoluteUrl(basePath) },
          { name: post.title, url },
        ]}
      />

      {/* Header */}
      <header className="bg-gradient-to-br from-maroon to-maroon-dark text-white pt-44 pb-16">
        <div className="max-w-3xl mx-auto px-6">
          <nav className="flex items-center gap-2 text-sm text-white/70 mb-6">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight size={14} />
            <Link href={basePath} className="hover:text-white">{sectionLabel}</Link>
          </nav>
          {post.category && !isEvent && (
            <span className="inline-block bg-gold text-maroon text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">
              {post.category.name}
            </span>
          )}
          <h1 className="font-serif text-3xl md:text-5xl font-bold leading-tight mb-6">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-5 text-sm text-white/80">
            {post.author?.name && (
              <span className="flex items-center gap-1.5">
                <User size={15} /> {post.author.name}
              </span>
            )}
            {headerDate && (
              <span className="flex items-center gap-1.5">
                <Calendar size={15} /> {headerDate}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Clock size={15} /> {post.readingTimeMinutes} min read
            </span>
          </div>
        </div>
      </header>

      {/* Cover image */}
      {post.coverImage && (
        <div className="max-w-4xl mx-auto px-6 -mt-10">
          <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-xl">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              sizes="(max-width: 895px) 100vw, 896px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      )}

      {/* Body */}
      <div className="max-w-3xl mx-auto px-6 py-10">
        <div
          className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-charcoal prose-a:text-maroon prose-img:rounded-2xl"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-12 pt-8 border-t border-gray-100">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="bg-light-gray text-warm-gray text-sm px-3 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-12">
          <Link
            href={basePath}
            className="inline-flex items-center gap-2 text-maroon font-semibold hover:gap-3 transition-all"
          >
            ← Back to {sectionLabel}
          </Link>
        </div>
      </div>
    </article>
  );
}
