import { notFound } from "next/navigation";
import PostForm, { type PostFormInitial } from "@/components/admin/PostForm";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

/** Format a Date as a `datetime-local` input value (YYYY-MM-DDTHH:mm). */
function toLocalInput(date: Date | null): string {
  if (!date) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours(),
  )}:${pad(date.getMinutes())}`;
}

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [post, categories] = await Promise.all([
    prisma.post.findUnique({ where: { id } }),
    prisma.category.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
  ]);

  if (!post) notFound();

  const initial: PostFormInitial = {
    id: post.id,
    title: post.title,
    slug: post.slug,
    type: post.type,
    status: post.status,
    excerpt: post.excerpt ?? "",
    content: post.content,
    coverImage: post.coverImage ?? "",
    categoryId: post.categoryId ?? "",
    tags: post.tags,
    metaTitle: post.metaTitle ?? "",
    metaDescription: post.metaDescription ?? "",
    ogImage: post.ogImage ?? "",
    publishedAt: toLocalInput(post.publishedAt),
  };

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-charcoal mb-8">Edit Post</h1>
      <PostForm mode="edit" categories={categories} initial={initial} />
    </div>
  );
}
