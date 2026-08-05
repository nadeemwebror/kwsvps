-- Foundation School — July 2026 calendar (7 items).
--
-- Run against the app database, e.g.
--   psql "$DATABASE_URL" -f prisma/sql/foundation-july-2026.sql
--
-- Safe to re-run: ON CONFLICT ("slug") DO UPDATE, so editing a value below and
-- re-running updates the row in place instead of creating a duplicate.
--
-- Prerequisite: prisma/sql/add-wing-categories.sql must have been run.
--
-- ---------------------------------------------------------------------------
-- WHY THESE ARE 'NEWS' AND NOT 'EVENT'
--
-- Upcoming Events filters on "eventDate" >= now() (src/lib/posts.ts,
-- getWingEvents / getUpcomingEventsPage). Every date below is in July 2026,
-- which has already passed, so as EVENT rows they would be inserted fine and
-- then never render on any page — no error, just silently absent.
--
-- Filed as NEWS they sort on "publishedAt" DESC and show in the Foundation
-- School News Corner and /news, newest first, which is what a record of
-- things that already happened wants.
--
-- If these are actually meant for a FUTURE session, do not edit them by hand —
-- see the EVENT variant at the bottom of this file.
--
-- Category: all seven are 'foundation-school' (Nursery to Class II).
-- Item 1 (School Reopens) is whole-school in nature; if it should appear on
-- Junior and Senior pages too, switch its category to 'all-school'.
-- ---------------------------------------------------------------------------

INSERT INTO "Post" (
  "id", "title", "slug", "type", "status",
  "excerpt", "content", "coverImage", "readingTimeMinutes",
  "publishedAt", "categoryId", "createdAt", "updatedAt"
) VALUES
  (
    'post_fnd_2026_07_01_reopen',
    'School Reopens After Summer Break',
    'school-reopens-after-summer-break-july-2026',
    'NEWS', 'PUBLISHED',
    'School reopened for the new session on Wednesday, 1 July 2026.',
    '<p>School reopened for the new session on Wednesday, 1 July 2026.</p>',
    NULL, 1,
    TIMESTAMP '2026-07-01 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'foundation-school'),
    now(), now()
  ),
  (
    'post_fnd_2026_07_18_museum',
    'Excursion: Visit to Museum of Illusions — Grades 1 & 2',
    'excursion-museum-of-illusions-grades-1-2',
    'NEWS', 'PUBLISHED',
    'Grades 1 and 2 visited the Museum of Illusions on Saturday, 18 July 2026.',
    '<p>Grades 1 and 2 visited the Museum of Illusions on Saturday, 18 July 2026.</p>',
    NULL, 1,
    TIMESTAMP '2026-07-18 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'foundation-school'),
    now(), now()
  ),
  (
    'post_fnd_2026_07_18_phonics',
    'Workshop for Parents, Nursery to UKG: Phonics in the Early Years',
    'parent-workshop-phonics-early-years',
    'NEWS', 'PUBLISHED',
    'A phonics workshop for parents of Nursery to UKG children.',
    '<p>A phonics workshop for parents of Nursery to UKG children, held on Saturday, 18 July 2026.</p>',
    NULL, 1,
    TIMESTAMP '2026-07-18 09:30:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'foundation-school'),
    now(), now()
  ),
  (
    'post_fnd_2026_07_18_blc',
    'Workshop for Parents — BLC, Grades 1 & 2',
    'parent-workshop-blc-grades-1-2',
    'NEWS', 'PUBLISHED',
    'A BLC workshop for parents of Grades 1 and 2.',
    '<p>A BLC workshop for parents of Grades 1 and 2, held on Saturday, 18 July 2026.</p>',
    NULL, 1,
    TIMESTAMP '2026-07-18 10:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'foundation-school'),
    now(), now()
  ),
  (
    'post_fnd_2026_07_29_culture_gully',
    'Culture Gully',
    'culture-gully-july-2026',
    'NEWS', 'PUBLISHED',
    NULL,                                  -- no detail supplied; card shows no standfirst
    '<p>Culture Gully, Wednesday, 29 July 2026.</p>',
    NULL, 1,
    TIMESTAMP '2026-07-29 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'foundation-school'),
    now(), now()
  ),
  (
    'post_fnd_2026_07_31_friendship_day',
    'Friendship Day Celebration — Nursery to Grade 2',
    'friendship-day-celebration-nursery-grade-2',
    'NEWS', 'PUBLISHED',
    'Nursery to Grade 2 celebrated Friendship Day on Friday, 31 July 2026.',
    '<p>Nursery to Grade 2 celebrated Friendship Day on Friday, 31 July 2026.</p>',
    NULL, 1,
    TIMESTAMP '2026-07-31 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'foundation-school'),
    now(), now()
  ),
  (
    'post_fnd_2026_07_31_assembly',
    'Assembly: ''Friendship Day'' — 2A & UKG A',
    'assembly-friendship-day-2a-ukg-a',
    'NEWS', 'PUBLISHED',
    'Classes 2A and UKG A presented the Friendship Day assembly.',
    '<p>Classes 2A and UKG A presented the Friendship Day assembly on Friday, 31 July 2026.</p>',
    NULL, 1,
    TIMESTAMP '2026-07-31 09:30:00',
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
  "publishedAt"        = EXCLUDED."publishedAt",
  "categoryId"         = EXCLUDED."categoryId",
  "updatedAt"          = now();


-- ── VERIFICATION ────────────────────────────────────────────────────────────
-- Mirrors getWingNews() for the Foundation page. The row shows the newest 4;
-- /news?category=foundation-school lists the rest.

SELECT p."publishedAt", p."title", c."slug" AS category
FROM "Post" p
JOIN "Category" c ON c."id" = p."categoryId"
WHERE p."status" = 'PUBLISHED'
  AND p."type"   = 'NEWS'
  AND c."slug" IN ('foundation-school', 'all-school')
ORDER BY p."publishedAt" DESC;


-- ── ADD A COVER PHOTO LATER ─────────────────────────────────────────────────
-- Cards render without one, so these were left NULL. To add:
--
-- UPDATE "Post"
-- SET "coverImage" = '/assets/foundation/friendship-day-2026.jpg',
--     "updatedAt"  = now()
-- WHERE "slug" = 'friendship-day-celebration-nursery-grade-2';


-- ── MAKE ITEM 1 WHOLE-SCHOOL ────────────────────────────────────────────────
-- 'all-school' puts one row on Foundation, Junior and Senior at once.
--
-- UPDATE "Post"
-- SET "categoryId" = (SELECT "id" FROM "Category" WHERE "slug" = 'all-school'),
--     "updatedAt"  = now()
-- WHERE "slug" = 'school-reopens-after-summer-break-july-2026';


-- ── EVENT VARIANT ───────────────────────────────────────────────────────────
-- Use ONLY if these dates belong to a future session. Converting to EVENT
-- without moving the date forward hides the row completely: Upcoming Events
-- and /events both require "eventDate" >= now().
--
-- Convert all seven to events, shifting each date forward by one year:
--
-- UPDATE "Post"
-- SET "type"      = 'EVENT',
--     "eventDate" = "publishedAt" + INTERVAL '1 year',
--     "updatedAt" = now()
-- WHERE "slug" IN (
--   'school-reopens-after-summer-break-july-2026',
--   'excursion-museum-of-illusions-grades-1-2',
--   'parent-workshop-phonics-early-years',
--   'parent-workshop-blc-grades-1-2',
--   'culture-gully-july-2026',
--   'friendship-day-celebration-nursery-grade-2',
--   'assembly-friendship-day-2a-ukg-a'
-- );
--
-- Then confirm they clear the cutoff — expect 7 rows:
-- SELECT "title", "eventDate" FROM "Post"
-- WHERE "type" = 'EVENT' AND "status" = 'PUBLISHED' AND "eventDate" >= now()
-- ORDER BY "eventDate";


-- ── AFTER RUNNING ───────────────────────────────────────────────────────────
-- Public queries are cached (unstable_cache, revalidate: 3600, tag "posts").
-- Raw SQL cannot call revalidateTag(), so changes can take up to an hour to
-- show. Restart the app, or open any post in /admin and save it.
