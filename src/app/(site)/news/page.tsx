import type { Metadata } from "next";
import { FeaturedPost, PostCard } from "@/components/blog/PostCard";
import Pagination from "@/components/ui/Pagination";
import { getPublishedPostsPage, toCardPost } from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";
import NewsContent from "./news-content";

const DESCRIPTION =
  "Get updated with Khaitan World School. From sports days and cultural showcases to orientation and wellbeing sessions, here is a running record of what has been happening on campus.";

function parsePage(value?: string): number {
  const n = Number(value);
  return Number.isFinite(n) && n > 1 ? Math.floor(n) : 1;
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}): Promise<Metadata> {
  const page = parsePage((await searchParams).page);
  const canonical =
    page > 1 ? absoluteUrl(`/news?page=${page}`) : absoluteUrl("/news");
  return {
    title: page > 1 ? `PR News – Page ${page}` : "PR News",
    description: DESCRIPTION,
    alternates: { canonical },
  };
}

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const page = parsePage((await searchParams).page);
  const { posts, page: current, totalPages } = await getPublishedPostsPage({
    page,
  });
  const cards = posts.map(toCardPost);
  // Feature the first post only on page 1; later pages are a plain grid.
  const showFeatured = current === 1 && cards.length > 0;
  const featured = showFeatured ? cards[0] : null;
  const gridCards = showFeatured ? cards.slice(1) : cards;

  return (
    <NewsContent
      postsSection={
        cards.length === 0 ? (
          <p className="text-center text-warm-gray text-lg py-16">
            No news yet. Check back soon!
          </p>
        ) : (
          <>
            {featured && <FeaturedPost post={featured} />}
            {gridCards.length > 0 && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {gridCards.map((post, i) => (
                  <PostCard key={post.slug} post={post} index={i} />
                ))}
              </div>
            )}
            <Pagination page={current} totalPages={totalPages} basePath="/news" />
          </>
        )
      }
    />
  );
}
