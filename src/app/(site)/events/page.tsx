import type { Metadata } from "next";
import { PostCard } from "@/components/blog/PostCard";
import Pagination from "@/components/ui/Pagination";
import CategoryFilter from "@/components/blog/CategoryFilter";
import {
  formatLongDate,
  getUpcomingEventsPage,
  toCardPost,
} from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";
import { wingCategoryBySlug } from "@/lib/wing-categories";
import EventsContent from "./events-content";

const DESCRIPTION =
  "Everything coming up at Khaitan World School — assemblies, carnivals, open houses and celebrations across the Foundation, Junior and Senior years.";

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
      label ? `${label} Events` : "Upcoming Events",
      page > 1 ? `Page ${page}` : null,
    ]
      .filter(Boolean)
      .join(" – "),
    description: DESCRIPTION,
    alternates: { canonical: absoluteUrl(`/events${suffix}`) },
  };
}

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; category?: string }>;
}) {
  const params = await searchParams;
  const page = parsePage(params.page);
  const category = parseCategory(params.category);

  const { posts, page: current, totalPages } = await getUpcomingEventsPage({
    page,
    categorySlug: category,
  });
  // Show the date the event happens, not the day the post went live.
  const cards = posts.map((p) => ({
    ...toCardPost(p),
    date: formatLongDate(p.eventDate),
  }));
  const basePath = category ? `/events?category=${category}` : "/events";

  return (
    <EventsContent
      eventsSection={
        <>
          <CategoryFilter basePath="/events" active={category} />
          {cards.length === 0 ? (
            <p className="text-center text-warm-gray text-lg py-10">
              Nothing on the calendar just yet. Check back soon!
            </p>
          ) : (
            <>
              <div className="grid md:grid-cols-2 gap-8">
                {cards.map((post, i) => (
                  <PostCard
                    key={post.slug}
                    post={post}
                    index={i}
                    showReadMore={false}
                  />
                ))}
              </div>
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
