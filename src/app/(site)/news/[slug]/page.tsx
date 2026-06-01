import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostDetail from "@/components/blog/PostDetail";
import { buildPostMetadata } from "@/lib/seo";
import { getAllPublishedSlugs, getPostBySlug } from "@/lib/posts";

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getAllPublishedSlugs();
  return slugs.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post not found" };
  return buildPostMetadata(post, `/news/${slug}`);
}

export default async function NewsPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <PostDetail
      post={post}
      basePath="/news"
      sectionLabel="News"
      jsonLdType="NewsArticle"
    />
  );
}
