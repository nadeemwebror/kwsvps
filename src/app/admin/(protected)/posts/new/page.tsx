import PostForm, { type PostFormInitial } from "@/components/admin/PostForm";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const EMPTY: PostFormInitial = {
  title: "",
  slug: "",
  type: "BLOG",
  status: "DRAFT",
  excerpt: "",
  content: "",
  coverImage: "",
  categoryId: "",
  tags: [],
  metaTitle: "",
  metaDescription: "",
  ogImage: "",
  publishedAt: "",
};

export default async function NewPostPage() {
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true },
  });

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-charcoal mb-8">New Post</h1>
      <PostForm mode="create" categories={categories} initial={EMPTY} />
    </div>
  );
}
