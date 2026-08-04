import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProgramDetail from "@/components/sections/ProgramDetail";
import WingDetail, { type WingFeed } from "@/components/sections/WingDetail";
import { PROGRAMS, getProgramBySlug } from "@/lib/programs";
import {
  WING_SECTION_LIMIT,
  formatLongDate,
  getWingEvents,
  getWingNews,
  toCardPost,
  toSectionCard,
} from "@/lib/posts";
import type { CardPost } from "@/lib/posts";
import { categorySlugsForProgram } from "@/lib/wing-categories";

export function generateStaticParams() {
  return PROGRAMS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) return { title: "Program not found" };
  return {
    title: `${program.title} — Academics | Khaitan World School`,
    description: program.cardDescription,
  };
  
}

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) notFound();

  if (program.group === "wings") {
    const { news, events } = await getWingFeeds(slug);
    return <WingDetail program={program} news={news} events={events} />;
  }
  return <ProgramDetail program={program} />;
}

/**
 * News Corner / Upcoming Events for a wing page. Both rows are CMS-driven and
 * scoped to the wing's own category plus "All School"; either is left off the
 * page when nothing is published for it. One extra row is fetched beyond the
 * four shown, purely to decide whether "View All" has anywhere to go.
 */
async function getWingFeeds(programSlug: string): Promise<{
  news?: WingFeed;
  events?: WingFeed<CardPost>;
}> {
  const categorySlugs = categorySlugsForProgram(programSlug);
  if (!categorySlugs) return {};

  let newsPosts: Awaited<ReturnType<typeof getWingNews>>;
  let eventPosts: Awaited<ReturnType<typeof getWingEvents>>;
  try {
    [newsPosts, eventPosts] = await Promise.all([
      getWingNews(categorySlugs, WING_SECTION_LIMIT + 1),
      getWingEvents(categorySlugs, WING_SECTION_LIMIT + 1),
    ]);
  } catch (err) {
    // The rest of the wing page is static content — a database that is down
    // or unconfigured should cost the two CMS rows, not the whole page.
    console.error(`Wing feeds unavailable for ${programSlug}:`, err);
    return {};
  }

  const wingCategory = categorySlugs[0];
  const build = <T,>(
    posts: Awaited<ReturnType<typeof getWingNews>>,
    basePath: string,
    toCard: (post: Awaited<ReturnType<typeof getWingNews>>[number]) => T,
  ): WingFeed<T> | undefined => {
    if (posts.length === 0) return undefined;
    return {
      items: posts.slice(0, WING_SECTION_LIMIT).map(toCard),
      viewAllHref: `${basePath}?category=${wingCategory}`,
      hasMore: posts.length > WING_SECTION_LIMIT,
    };
  };

  return {
    news: build(newsPosts, "/news", (p) => toSectionCard(p, "publishedAt")),
    // Events use the /events listing card, so they carry the same shape — with
    // the date the event happens, not the day the post went live.
    events: build(eventPosts, "/events", (p) => ({
      ...toCardPost(p),
      date: formatLongDate(p.eventDate),
    })),
  };
}
