import "server-only";
import { unstable_cache } from "next/cache";
import { PostStatus, PostType, type Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export const POSTS_TAG = "posts";

const postWithRelations = {
  include: {
    category: true,
    author: { select: { name: true } },
  },
} satisfies Prisma.PostDefaultArgs;

export type PostWithRelations = Prisma.PostGetPayload<typeof postWithRelations>;

/** Normalized shape consumed by the card/listing components. */
export interface CardPost {
  title: string;
  slug: string;
  excerpt: string;
  /** null when the post has no cover photo — cards then render without one. */
  coverImage: string | null;
  category: string;
  date: string;
  readTime: string;
  basePath: string;
  /**
   * Events carry their wing in the surrounding section, not on the card, so
   * the category badge is dropped for them — the date is what a visitor is
   * scanning an events row for.
   */
  isEvent: boolean;
}

/**
 * Coerce a value that *should* be a Date but may arrive as an ISO string,
 * because unstable_cache JSON-serializes its payload (Dates -> strings).
 */
export function asDate(value: Date | string | null | undefined): Date | null {
  if (!value) return null;
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function formatPostDate(date: Date | string | null): string {
  const d = asDate(date);
  if (!d) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(d);
}

export function toCardPost(post: PostWithRelations): CardPost {
  return {
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt ?? "",
    coverImage: post.coverImage,
    category: post.category?.name ?? "Article",
    date: formatPostDate(post.publishedAt),
    readTime: `${post.readingTimeMinutes} min read`,
    // All public posts now live under /news regardless of their stored type.
    basePath: "/news",
    isEvent: post.type === PostType.EVENT,
  };
}

export const getPublishedPosts = unstable_cache(
  async (opts: { type?: PostType; categorySlug?: string; limit?: number } = {}) => {
    return prisma.post.findMany({
      where: {
        status: PostStatus.PUBLISHED,
        ...(opts.type ? { type: opts.type } : {}),
        ...(opts.categorySlug ? { category: { slug: opts.categorySlug } } : {}),
      },
      orderBy: { publishedAt: "desc" },
      take: opts.limit,
      ...postWithRelations,
    });
  },
  ["published-posts"],
  { tags: [POSTS_TAG], revalidate: 3600 },
);

/* ------------------------------------------------------------------ */
/*  Wing sections — News Corner / Upcoming Events                      */
/* ------------------------------------------------------------------ */

/** How many cards each wing row shows before "View All" takes over. */
export const WING_SECTION_LIMIT = 4;

/** Full-date form used on the wing cards, e.g. "13 July, 2026". */
export function formatLongDate(date: Date | string | null): string {
  const d = asDate(date);
  if (!d) return "";
  const parts = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).formatToParts(d);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("day")} ${get("month")}, ${get("year")}`;
}

/** Shape the NewsCorner / UpcomingEvents cards consume. */
export interface SectionCard {
  title: string;
  excerpt: string;
  date: string;
  href: string;
  image?: string;
}

export function toSectionCard(
  post: PostWithRelations,
  dateField: "publishedAt" | "eventDate" = "publishedAt",
): SectionCard {
  return {
    title: post.title,
    excerpt: post.excerpt ?? "",
    date: formatLongDate(post[dateField] ?? post.publishedAt),
    href: `/news/${post.slug}`,
    image: post.coverImage ?? undefined,
  };
}

/**
 * Latest published news for a wing — its own category plus All School.
 * `limit` is one more than the row shows, so the caller can tell whether a
 * "View All" page would have anything extra to offer.
 */
export const getWingNews = unstable_cache(
  async (categorySlugs: string[], limit: number) => {
    return prisma.post.findMany({
      where: {
        status: PostStatus.PUBLISHED,
        type: PostType.NEWS,
        category: { slug: { in: categorySlugs } },
      },
      orderBy: { publishedAt: "desc" },
      take: limit,
      ...postWithRelations,
    });
  },
  ["wing-news"],
  { tags: [POSTS_TAG], revalidate: 3600 },
);

/**
 * Events still to come for a wing, soonest first. Events with no date set are
 * left out rather than shown forever. Cached for an hour, so an event can
 * linger that long past its date before dropping off.
 */
export const getWingEvents = unstable_cache(
  async (categorySlugs: string[], limit: number) => {
    return prisma.post.findMany({
      where: {
        status: PostStatus.PUBLISHED,
        type: PostType.EVENT,
        eventDate: { gte: new Date() },
        category: { slug: { in: categorySlugs } },
      },
      orderBy: { eventDate: "asc" },
      take: limit,
      ...postWithRelations,
    });
  },
  ["wing-events"],
  { tags: [POSTS_TAG], revalidate: 3600 },
);

export const POSTS_PAGE_SIZE = 9;

export interface PaginatedPosts {
  posts: PostWithRelations[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

/**
 * Server-side paginated published posts (DB-level skip/take + count).
 * Events are excluded unless asked for by type — they have their own listing
 * and would otherwise appear in /news ordered by the wrong date.
 */
export const getPublishedPostsPage = unstable_cache(
  async (opts: {
    type?: PostType;
    categorySlug?: string;
    page?: number;
    pageSize?: number;
  }): Promise<PaginatedPosts> => {
    const pageSize = opts.pageSize ?? POSTS_PAGE_SIZE;
    const where = {
      status: PostStatus.PUBLISHED,
      ...(opts.type ? { type: opts.type } : { type: { not: PostType.EVENT } }),
      ...(opts.categorySlug ? { category: { slug: opts.categorySlug } } : {}),
    };
    const total = await prisma.post.count({ where });
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const page = Math.min(Math.max(1, opts.page ?? 1), totalPages);
    const posts = await prisma.post.findMany({
      where,
      orderBy: { publishedAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
      ...postWithRelations,
    });
    return { posts, total, page, pageSize, totalPages };
  },
  ["published-posts-page"],
  { tags: [POSTS_TAG], revalidate: 3600 },
);

/** Paginated upcoming events for the /events listing, soonest first. */
export const getUpcomingEventsPage = unstable_cache(
  async (opts: {
    categorySlug?: string;
    page?: number;
    pageSize?: number;
  }): Promise<PaginatedPosts> => {
    const pageSize = opts.pageSize ?? POSTS_PAGE_SIZE;
    const where = {
      status: PostStatus.PUBLISHED,
      type: PostType.EVENT,
      eventDate: { gte: new Date() },
      ...(opts.categorySlug ? { category: { slug: opts.categorySlug } } : {}),
    };
    const total = await prisma.post.count({ where });
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const page = Math.min(Math.max(1, opts.page ?? 1), totalPages);
    const posts = await prisma.post.findMany({
      where,
      orderBy: { eventDate: "asc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
      ...postWithRelations,
    });
    return { posts, total, page, pageSize, totalPages };
  },
  ["upcoming-events-page"],
  { tags: [POSTS_TAG], revalidate: 3600 },
);

export const getPostBySlug = unstable_cache(
  async (slug: string, type?: PostType): Promise<PostWithRelations | null> => {
    return prisma.post.findFirst({
      where: { slug, status: PostStatus.PUBLISHED, ...(type ? { type } : {}) },
      ...postWithRelations,
    });
  },
  ["post-by-slug"],
  { tags: [POSTS_TAG], revalidate: 3600 },
);

export const getAllPublishedSlugs = unstable_cache(
  async (type?: PostType) => {
    return prisma.post.findMany({
      where: { status: PostStatus.PUBLISHED, ...(type ? { type } : {}) },
      select: { slug: true, type: true, updatedAt: true },
    });
  },
  ["published-slugs"],
  { tags: [POSTS_TAG], revalidate: 3600 },
);

export const getCategories = unstable_cache(
  async () => prisma.category.findMany({ orderBy: { name: "asc" } }),
  ["categories"],
  { tags: [POSTS_TAG], revalidate: 3600 },
);
