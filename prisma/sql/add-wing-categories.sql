-- Add the four wing categories the admin post form offers.
--
-- Run against the app database, e.g.
--   psql "$DATABASE_URL" -f prisma/sql/add-wing-categories.sql
--
-- Safe to re-run: ON CONFLICT DO NOTHING, so existing rows are untouched.
-- Leaves the older categories (Student Tips, Academics, Parenting, School
-- News, Events) in place — posts already filed under them keep them.
--
-- "Category"."id" is TEXT with no database default (Prisma generates cuid()
-- in the application), so the ids below are supplied explicitly. Any unique
-- text is valid; these are readable and make the script deterministic.
--
-- Slugs MUST match src/lib/wing-categories.ts — the picker filters on them.

INSERT INTO "Category" ("id", "name", "slug") VALUES
  ('cat_foundation_school', 'Foundation School', 'foundation-school'),
  ('cat_junior_school',     'Junior School',     'junior-school'),
  ('cat_senior_school',     'Senior School',     'senior-school'),
  ('cat_all_school',        'All School',        'all-school')
ON CONFLICT ("slug") DO NOTHING;

-- Verification: expect 4 rows back.
SELECT "slug", "name"
FROM "Category"
WHERE "slug" IN (
  'foundation-school',
  'junior-school',
  'senior-school',
  'all-school'
)
ORDER BY "slug";
