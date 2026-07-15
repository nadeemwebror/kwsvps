import type { Metadata } from "next";
import PostListing from "@/components/blog/PostListing";
import { getPublishedPostsPage } from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";

const DESCRIPTION =
  "Latest PR news, events, stories, and announcements from the Khaitan World School community.";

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
  const canonical = page > 1 ? absoluteUrl(`/news?page=${page}`) : absoluteUrl("/news");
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

  return (
    <PostListing
      posts={posts}
      heroTitle="PR"
      heroHighlight="News"
      heroHighlightClassName="text-black"
      heroSubtitle={DESCRIPTION}
      breadcrumb="PR News"
      emptyMessage="No news yet. Check back soon!"
      page={current}
      totalPages={totalPages}
      basePath="/news"
    />
  );
}
