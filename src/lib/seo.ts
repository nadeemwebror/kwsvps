import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";
import { asDate, type PostWithRelations } from "@/lib/posts";

/** Build per-post Metadata (title, description, canonical, OG, Twitter). */
export function buildPostMetadata(
  post: PostWithRelations,
  path: string,
): Metadata {
  const title = post.metaTitle || post.title;
  const description = post.metaDescription || post.excerpt || undefined;
  const url = absoluteUrl(path);
  const image = post.ogImage || post.coverImage || undefined;
  const publishedAt = asDate(post.publishedAt);
  const modifiedAt = asDate(post.updatedAt);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      images: image ? [{ url: image }] : undefined,
      publishedTime: publishedAt?.toISOString(),
      modifiedTime: modifiedAt?.toISOString(),
      authors: post.author?.name ? [post.author.name] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}
