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
  coverImage: string;
  category: string;
  date: string;
  readTime: string;
  basePath: string;
}

const FALLBACK_IMAGE =
  "https://khaitanworld.com/wp-content/uploads/2026/01/How-I-went-from-lazy-student-to-a-success.png";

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
    coverImage: post.coverImage ?? FALLBACK_IMAGE,
    category: post.category?.name ?? "Article",
    date: formatPostDate(post.publishedAt),
    readTime: `${post.readingTimeMinutes} min read`,
    // All public posts now live under /news regardless of their stored type.
    basePath: "/news",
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

export const POSTS_PAGE_SIZE = 9;

export interface PaginatedPosts {
  posts: PostWithRelations[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

/** Server-side paginated published posts (DB-level skip/take + count). */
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
      ...(opts.type ? { type: opts.type } : {}),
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
