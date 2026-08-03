import type { Metadata } from "next";
import { FeaturedPost, PostCard } from "@/components/blog/PostCard";
import Pagination from "@/components/ui/Pagination";
import CategoryFilter from "@/components/blog/CategoryFilter";
import { getPublishedPostsPage, toCardPost } from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";
import { wingCategoryBySlug } from "@/lib/wing-categories";
import NewsContent from "./news-content";

const DESCRIPTION =
  "Get updated with Khaitan World School. From sports days and cultural showcases to orientation and wellbeing sessions, here is a running record of what has been happening on campus.";

function parsePage(value?: string): number {
  const n = Number(value);
  return Number.isFinite(n) && n > 1 ? Math.floor(n) : 1;
}

/** Only the fixed wing categories filter the listing; anything else is ignored. */
function parseCategory(value?: string): string | undefined {
  return value && wingCategoryBySlug(value) ? value : undefined;
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; category?: string }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const page = parsePage(params.page);
  const category = parseCategory(params.category);
  const query = new URLSearchParams();
  if (category) query.set("category", category);
  if (page > 1) query.set("page", String(page));
  const suffix = query.toString() ? `?${query}` : "";
  const label = category ? wingCategoryBySlug(category)!.name : null;

  return {
    title: [
      label ? `${label} News` : "PR News",
      page > 1 ? `Page ${page}` : null,
    ]
      .filter(Boolean)
      .join(" – "),
    description: DESCRIPTION,
    alternates: { canonical: absoluteUrl(`/news${suffix}`) },
  };
}

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; category?: string }>;
}) {
  const params = await searchParams;
  const page = parsePage(params.page);
  const category = parseCategory(params.category);

  const { posts, page: current, totalPages } = await getPublishedPostsPage({
    page,
    categorySlug: category,
  });
  const cards = posts.map(toCardPost);
  // Feature the first post only on page 1; later pages are a plain grid.
  const showFeatured = current === 1 && cards.length > 0;
  const featured = showFeatured ? cards[0] : null;
  const gridCards = showFeatured ? cards.slice(1) : cards;
  const basePath = category ? `/news?category=${category}` : "/news";

  return (
    <NewsContent
      postsSection={
        <>
          <CategoryFilter basePath="/news" active={category} />
          {cards.length === 0 ? (
            <p className="text-center text-warm-gray text-lg py-10">
              No news here yet. Check back soon!
            </p>
          ) : (
            <>
              {featured && <FeaturedPost post={featured} />}
              {gridCards.length > 0 && (
                <div className="grid md:grid-cols-2 gap-8">
                  {gridCards.map((post, i) => (
                    <PostCard key={post.slug} post={post} index={i} />
                  ))}
                </div>
              )}
              <Pagination
                page={current}
                totalPages={totalPages}
                basePath={basePath}
              />
            </>
          )}
        </>
      }
    />
  );
}
