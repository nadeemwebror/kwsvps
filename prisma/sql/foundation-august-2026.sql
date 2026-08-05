-- Foundation School — August 2026 calendar (7 items).
--
-- Run against the app database, e.g.
--   psql "$DATABASE_URL" -f prisma/sql/foundation-august-2026.sql
--
-- Safe to re-run: ON CONFLICT ("slug") DO UPDATE, so editing a value below and
-- re-running updates the row in place instead of creating a duplicate.
--
-- Prerequisite: prisma/sql/add-wing-categories.sql must have been run.
--
-- ---------------------------------------------------------------------------
-- These ARE events, unlike the July batch. Every date below is still ahead of
-- today, so they clear the "eventDate" >= now() filter in getWingEvents() and
-- render in the Upcoming Events row on the Foundation page and in /events,
-- soonest first.
--
-- Each drops off that row on its own date. Nothing else is needed to retire
-- them — but note the queries are cached for an hour, so an item can linger
-- that long past its date.
--
-- To keep one as a permanent record after it happens, convert it to news:
--   UPDATE "Post" SET "type" = 'NEWS', "publishedAt" = "eventDate",
--                     "updatedAt" = now()
--   WHERE "slug" = '<slug>';
--
-- Category: all seven are 'foundation-school' (Nursery to Class II).
-- Same-day items are staggered by time so they sort in calendar order.
-- ---------------------------------------------------------------------------

INSERT INTO "Post" (
  "id", "title", "slug", "type", "status",
  "excerpt", "content", "coverImage", "readingTimeMinutes",
  "publishedAt", "eventDate", "categoryId", "createdAt", "updatedAt"
) VALUES
  (
    'post_fnd_2026_08_13_independence_day',
    'Independence Day Celebration — Nursery to Grade 2',
    'independence-day-celebration-nursery-grade-2-2026',
    'EVENT', 'PUBLISHED',
    'Nursery to Grade 2 mark Independence Day on Thursday, 13 August 2026.',
    '<p>Nursery to Grade 2 mark Independence Day on Thursday, 13 August 2026.</p>',
    NULL, 1,
    now(),
    TIMESTAMP '2026-08-13 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'foundation-school'),
    now(), now()
  ),
  (
    'post_fnd_2026_08_22_lc2_culmination',
    'Learning Cycle 2 Culmination',
    'learning-cycle-2-culmination-august-2026',
    'EVENT', 'PUBLISHED',
    NULL,                                  -- no detail supplied; card shows no standfirst
    '<p>Learning Cycle 2 Culmination, Saturday, 22 August 2026.</p>',
    NULL, 1,
    now(),
    TIMESTAMP '2026-08-22 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'foundation-school'),
    now(), now()
  ),
  (
    'post_fnd_2026_08_22_exit_point',
    'Exit Point — Nursery to Grade 2',
    'exit-point-nursery-grade-2-august-2026',
    'EVENT', 'PUBLISHED',
    'Nursery to Grade 2 showcase their learning at the Exit Point.',
    '<p>Nursery to Grade 2 showcase their learning at the Exit Point on Saturday, 22 August 2026.</p>',
    NULL, 1,
    now(),
    TIMESTAMP '2026-08-22 09:30:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'foundation-school'),
    now(), now()
  ),
  (
    'post_fnd_2026_08_25_milad_rakshabandhan',
    'Milad-un-Nabi & Rakshabandhan Celebration — Nursery to Grade 2',
    'milad-un-nabi-rakshabandhan-celebration-nursery-grade-2',
    'EVENT', 'PUBLISHED',
    'Nursery to Grade 2 celebrate Milad-un-Nabi and Rakshabandhan.',
    '<p>Nursery to Grade 2 celebrate Milad-un-Nabi and Rakshabandhan on Tuesday, 25 August 2026.</p>',
    NULL, 1,
    now(),
    TIMESTAMP '2026-08-25 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'foundation-school'),
    now(), now()
  ),
  (
    'post_fnd_2026_08_27_assembly_ukg_c',
    'Assembly: Rakshabandhan — UKG C',
    'assembly-rakshabandhan-ukg-c',
    'EVENT', 'PUBLISHED',
    'UKG C presents the Rakshabandhan assembly.',
    '<p>UKG C presents the Rakshabandhan assembly on Thursday, 27 August 2026.</p>',
    NULL, 1,
    now(),
    TIMESTAMP '2026-08-27 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'foundation-school'),
    now(), now()
  ),
  (
    'post_fnd_2026_08_27_assembly_2b',
    'Assembly: Rakshabandhan — Grade 2B',
    'assembly-rakshabandhan-grade-2b',
    'EVENT', 'PUBLISHED',
    'Grade 2B presents the Rakshabandhan assembly.',
    '<p>Grade 2B presents the Rakshabandhan assembly on Thursday, 27 August 2026.</p>',
    NULL, 1,
    now(),
    TIMESTAMP '2026-08-27 09:30:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'foundation-school'),
    now(), now()
  ),
  (
    'post_fnd_2026_08_31_blue_colour_day',
    'Nursery: Blue Colour Day and Beach Party',
    'nursery-blue-colour-day-beach-party',
    'EVENT', 'PUBLISHED',
    'Nursery comes dressed in blue for a Colour Day and Beach Party.',
    '<p>Nursery comes dressed in blue for a Colour Day and Beach Party on Monday, 31 August 2026.</p>',
    NULL, 1,
    now(),
    TIMESTAMP '2026-08-31 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'foundation-school'),
    now(), now()
  )
ON CONFLICT ("slug") DO UPDATE SET
  "title"              = EXCLUDED."title",
  "excerpt"            = EXCLUDED."excerpt",
  "content"            = EXCLUDED."content",
  "coverImage"         = EXCLUDED."coverImage",
  "readingTimeMinutes" = EXCLUDED."readingTimeMinutes",
  "type"               = EXCLUDED."type",
  "status"             = EXCLUDED."status",
  "eventDate"          = EXCLUDED."eventDate",
  "categoryId"         = EXCLUDED."categoryId",
  "updatedAt"          = now();
  -- "publishedAt" deliberately not overwritten: re-running should not reset
  -- the date the announcement first went up.


-- ── VERIFICATION ────────────────────────────────────────────────────────────
-- Mirrors getWingEvents() for the Foundation page. The row shows the soonest
-- 4; /events?category=foundation-school lists the rest. Expect 7 today,
-- shrinking by one as each date passes.

SELECT p."eventDate", p."title", c."slug" AS category
FROM "Post" p
JOIN "Category" c ON c."id" = p."categoryId"
WHERE p."status"    = 'PUBLISHED'
  AND p."type"      = 'EVENT'
  AND p."eventDate" >= now()
  AND c."slug" IN ('foundation-school', 'all-school')
ORDER BY p."eventDate" ASC;


-- ── RESCHEDULE ONE ──────────────────────────────────────────────────────────
-- UPDATE "Post"
-- SET "eventDate" = TIMESTAMP '2026-09-03 09:00:00',
--     "updatedAt" = now()
-- WHERE "slug" = 'nursery-blue-colour-day-beach-party';


-- ── ADD A COVER PHOTO LATER ─────────────────────────────────────────────────
-- UPDATE "Post"
-- SET "coverImage" = '/assets/foundation/independence-day-2026.jpg',
--     "updatedAt"  = now()
-- WHERE "slug" = 'independence-day-celebration-nursery-grade-2-2026';


-- ── AFTER RUNNING ───────────────────────────────────────────────────────────
-- Public queries are cached (unstable_cache, revalidate: 3600, tag "posts").
-- Raw SQL cannot call revalidateTag(), so changes can take up to an hour to
-- show. Restart the app, or open any post in /admin and save it.
