"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { PostStatus, PostType } from "@prisma/client";
import readingTime from "reading-time";
import slugify from "slugify";
import sanitizeHtml from "sanitize-html";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { POSTS_TAG } from "@/lib/posts";
import { WING_CATEGORIES } from "@/lib/wing-categories";

const postSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().optional(),
  type: z.nativeEnum(PostType),
  status: z.nativeEnum(PostStatus),
  excerpt: z.string().optional(),
  content: z.string().default(""),
  coverImage: z.string().url().optional().or(z.literal("")),
  categoryId: z.string().optional().or(z.literal("")),
  tags: z.array(z.string()).default([]),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  ogImage: z.string().url().optional().or(z.literal("")),
  publishedAt: z.string().optional(),
  eventDate: z.string().optional(),
})
  // An event with no date would never surface in Upcoming Events.
  .refine((v) => v.type !== PostType.EVENT || Boolean(v.eventDate), {
    message: "Event date is required for events",
    path: ["eventDate"],
  });

export type PostInput = z.input<typeof postSchema>;
export type ActionResult = { ok: boolean; error?: string };

async function requireAuth() {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
  return session.user;
}

/** Generate a unique slug, optionally excluding the post being updated. */
async function uniqueSlug(base: string, excludeId?: string): Promise<string> {
  const root = slugify(base, { lower: true, strict: true }) || "post";
  let candidate = root;
  let n = 1;
  // Loop until no other post owns the candidate slug.
  while (true) {
    const existing = await prisma.post.findUnique({ where: { slug: candidate } });
    if (!existing || existing.id === excludeId) return candidate;
    n += 1;
    candidate = `${root}-${n}`;
  }
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, " ");
}

/**
 * Server-side sanitization allow-list. Matches the output of the TipTap editor
 * (StarterKit + Link + Image): headings, basic marks, lists, blockquotes,
 * code, links, and images. Anything outside this set is stripped.
 */
const SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [
    "p", "br", "hr",
    "h1", "h2", "h3", "h4",
    "strong", "b", "em", "i", "s", "del", "u",
    "ul", "ol", "li",
    "blockquote", "pre", "code",
    "a", "img",
  ],
  allowedAttributes: {
    a: ["href", "rel", "target"],
    img: ["src", "alt", "title"],
  },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  // Images are uploaded to Azure and referenced by absolute https URLs.
  allowedSchemesByTag: { img: ["http", "https"] },
};

function revalidatePublic() {
  revalidateTag(POSTS_TAG, "max");
  revalidatePath("/");
  revalidatePath("/news");
  revalidatePath("/events");
  // The wing pages render the News Corner / Upcoming Events rows.
  for (const c of WING_CATEGORIES) {
    if (c.programSlug) revalidatePath(`/academics/${c.programSlug}`);
  }
}

function buildData(
  input: z.infer<typeof postSchema>,
  slug: string,
  authorId: string,
  existingPublishedAt: Date | null,
) {
  const sanitized = sanitizeHtml(input.content, SANITIZE_OPTIONS);
  const minutes = Math.max(1, Math.ceil(readingTime(stripHtml(sanitized)).minutes));

  // Set publishedAt the first time a post becomes PUBLISHED, honoring a manual override.
  let publishedAt = existingPublishedAt;
  if (input.publishedAt) {
    publishedAt = new Date(input.publishedAt);
  } else if (input.status === PostStatus.PUBLISHED && !publishedAt) {
    publishedAt = new Date();
  }

  return {
    title: input.title,
    slug,
    type: input.type,
    status: input.status,
    excerpt: input.excerpt || null,
    content: sanitized,
    coverImage: input.coverImage || null,
    readingTimeMinutes: minutes,
    tags: input.tags,
    metaTitle: input.metaTitle || null,
    metaDescription: input.metaDescription || null,
    ogImage: input.ogImage || null,
    publishedAt,
    eventDate:
      input.type === PostType.EVENT && input.eventDate
        ? new Date(input.eventDate)
        : null,
    categoryId: input.categoryId || null,
    authorId,
  };
}

export async function createPost(raw: PostInput): Promise<ActionResult> {
  const user = await requireAuth();
  const parsed = postSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const slug = await uniqueSlug(parsed.data.slug || parsed.data.title);
  await prisma.post.create({
    data: buildData(parsed.data, slug, user.id, null),
  });

  revalidatePublic();
  redirect("/admin");
}

export async function updatePost(id: string, raw: PostInput): Promise<ActionResult> {
  const user = await requireAuth();
  const parsed = postSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const existing = await prisma.post.findUnique({ where: { id } });
  if (!existing) return { ok: false, error: "Post not found" };

  const slug = await uniqueSlug(parsed.data.slug || parsed.data.title, id);
  await prisma.post.update({
    where: { id },
    data: buildData(parsed.data, slug, existing.authorId ?? user.id, existing.publishedAt),
  });

  revalidatePublic();
  revalidatePath(`/news/${slug}`);
  redirect("/admin");
}

export async function deletePost(id: string): Promise<void> {
  await requireAuth();
  await prisma.post.delete({ where: { id } });
  revalidatePublic();
  revalidatePath("/admin");
}
