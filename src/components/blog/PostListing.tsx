import PageHero from "@/components/ui/PageHero";
import Pagination from "@/components/ui/Pagination";
import { FeaturedPost, PostCard } from "@/components/blog/PostCard";
import { toCardPost, type PostWithRelations } from "@/lib/posts";

interface PostListingProps {
  posts: PostWithRelations[];
  heroTitle: string;
  heroHighlight: string;
  heroHighlightClassName?: string;
  heroSubtitle: string;
  breadcrumb: string;
  emptyMessage: string;
  page: number;
  totalPages: number;
  basePath: string;
}

export default function PostListing({
  posts,
  heroTitle,
  heroHighlight,
  heroHighlightClassName,
  heroSubtitle,
  breadcrumb,
  emptyMessage,
  page,
  totalPages,
  basePath,
}: PostListingProps) {
  const cards = posts.map(toCardPost);
  // Feature the first post only on page 1; later pages are a plain grid.
  const showFeatured = page === 1 && cards.length > 0;
  const featured = showFeatured ? cards[0] : null;
  const gridCards = showFeatured ? cards.slice(1) : cards;

  return (
    <>
      <PageHero
        title={heroTitle}
        highlight={heroHighlight}
        highlightClassName={heroHighlightClassName}
        subtitle={heroSubtitle}
        breadcrumb={breadcrumb}
      />

      <section className="py-24 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          {cards.length === 0 ? (
            <p className="text-center text-warm-gray text-lg py-16">{emptyMessage}</p>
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
              <Pagination page={page} totalPages={totalPages} basePath={basePath} />
            </>
          )}
        </div>
      </section>
    </>
  );
}
