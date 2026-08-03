import { notFound } from "next/navigation";
import PostForm, { type PostFormInitial } from "@/components/admin/PostForm";
import { prisma } from "@/lib/prisma";
import { getAssignableCategories } from "@/lib/admin-categories";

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

  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) notFound();

  const categories = await getAssignableCategories(post.categoryId);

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
    eventDate: toLocalInput(post.eventDate),
  };

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-charcoal mb-8">Edit Post</h1>
      <PostForm mode="edit" categories={categories} initial={initial} />
    </div>
  );
}
