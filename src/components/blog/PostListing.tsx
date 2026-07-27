import StandardHero from "@/components/ui/StandardHero";
import Pagination from "@/components/ui/Pagination";
import { FeaturedPost, PostCard } from "@/components/blog/PostCard";
import { toCardPost, type PostWithRelations } from "@/lib/posts";

interface PostListingProps {
  posts: PostWithRelations[];
  heroTitle: string;
  heroSubtitle: string;
  /** Hero background photo — image placeholder until set */
  heroImage?: string;
  emptyMessage: string;
  page: number;
  totalPages: number;
  basePath: string;
}

export default function PostListing({
  posts,
  heroTitle,
  heroSubtitle,
  heroImage,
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
      <StandardHero title={heroTitle} subtitle={heroSubtitle} image={heroImage} />

      <section className="py-14 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6">
          {cards.length === 0 ? (
            <p className="text-center text-warm-gray text-lg py-10">{emptyMessage}</p>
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
