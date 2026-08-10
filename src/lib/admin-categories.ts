import "server-only";
import { prisma } from "@/lib/prisma";
import { WING_CATEGORY_SLUGS } from "@/lib/wing-categories";

/**
 * Categories offered in the admin post form — the fixed wing set only, so a
 * post can't be filed somewhere no page looks for it.
 *
 * `currentId` keeps a post's existing category in the list even when it is an
 * older, non-wing one; without it, opening such a post for editing would
 * silently reset its category on save.
 */
export async function getAssignableCategories(currentId?: string | null) {
  const categories = await prisma.category.findMany({
    
    where: { slug: { in: WING_CATEGORY_SLUGS } },
    orderBy: { name: "asc" },
    select: { id: true, name: true },
  });

  if (currentId && !categories.some((c) => c.id === currentId)) {
    const legacy = await prisma.category.findUnique({
      where: { id: currentId },
      select: { id: true, name: true },
    });
    if (legacy) categories.push({ ...legacy, name: `${legacy.name} (retired)` });
  }

  return categories;
}
