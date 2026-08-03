/**
 * The fixed set of categories the News Corner / Upcoming Events rows key off.
 *
 * These are the only categories offered in the admin post form, so an editor
 * can only file a post somewhere a wing page will actually look for it. The
 * slugs must match rows in the Category table — `npm run db:seed` upserts them.
 */

export const ALL_SCHOOL_CATEGORY_SLUG = "all-school";

export interface WingCategory {
  /** Category slug in the database */
  slug: string;
  /** Display name in the admin picker */
  name: string;
  /** Program slug of the wing page it feeds, if it maps to one */
  programSlug?: string;
}

export const WING_CATEGORIES: WingCategory[] = [
  {
    slug: "foundation-school",
    name: "Foundation School",
    programSlug: "foundation-school",
  },
  { slug: "junior-school", name: "Junior School", programSlug: "junior-school" },
  { slug: "senior-school", name: "Senior School", programSlug: "senior-school" },
  { slug: ALL_SCHOOL_CATEGORY_SLUG, name: "All School" },
];

export const WING_CATEGORY_SLUGS = WING_CATEGORIES.map((c) => c.slug);

/**
 * Category slugs a wing page pulls from — its own, plus All School, so a
 * whole-school notice shows on every wing without being duplicated.
 */
export function categorySlugsForProgram(programSlug: string): string[] | null {
  const wing = WING_CATEGORIES.find((c) => c.programSlug === programSlug);
  if (!wing) return null;
  return [wing.slug, ALL_SCHOOL_CATEGORY_SLUG];
}

export function wingCategoryBySlug(slug: string): WingCategory | undefined {
  return WING_CATEGORIES.find((c) => c.slug === slug);
}
