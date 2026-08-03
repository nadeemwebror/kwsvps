import PostForm, { type PostFormInitial } from "@/components/admin/PostForm";
import { getAssignableCategories } from "@/lib/admin-categories";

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
  eventDate: "",
};

export default async function NewPostPage() {
  const categories = await getAssignableCategories();

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-charcoal mb-8">New Post</h1>
      <PostForm mode="create" categories={categories} initial={EMPTY} />
    </div>
  );
}
