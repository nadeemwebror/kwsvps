-- Add / update News Corner and Upcoming Events rows.
--
-- Run against the app database, e.g.
--   psql "$DATABASE_URL" -f prisma/sql/add-news-and-events.sql
--
-- Safe to re-run: every INSERT is ON CONFLICT ("slug") DO UPDATE, so running
-- it twice edits the same rows instead of creating duplicates. Change the
-- values below and re-run to update an item.
--
-- Prerequisite: prisma/sql/add-wing-categories.sql must have been run — the
-- category slugs below are looked up from "Category".
--
-- Two columns have NO database default because Prisma fills them in the
-- application, so raw SQL must supply them itself:
--   "id"        — TEXT, Prisma generates cuid(). Any unique text works.
--   "updatedAt" — TIMESTAMP(3) NOT NULL, no DEFAULT.
--
-- ---------------------------------------------------------------------------
-- What the wing pages actually query (src/lib/posts.ts) — a row is invisible
-- unless it satisfies ALL of these:
--
--   News Corner      status = 'PUBLISHED'
--                    type   = 'NEWS'
--                    category slug IN (<wing>, 'all-school')
--                    ordered by "publishedAt" DESC  → leave it NULL and the
--                    row sorts last and shows a blank date.
--
--   Upcoming Events  status    = 'PUBLISHED'
--                    type      = 'EVENT'
--                    eventDate >= now()   → a past date drops the row
--                    category slug IN (<wing>, 'all-school')
--                    ordered by "eventDate" ASC
--
-- Category slugs (must match src/lib/wing-categories.ts):
--   'foundation-school' | 'junior-school' | 'senior-school' | 'all-school'
-- 'all-school' shows on all three wing pages at once.
--
-- CACHE: these queries are wrapped in unstable_cache with revalidate: 3600.
-- The admin UI calls revalidateTag() on save; raw SQL cannot, so the site can
-- serve stale rows for up to an hour. See the note at the bottom of this file.
-- ---------------------------------------------------------------------------


-- ── NEWS ────────────────────────────────────────────────────────────────────
-- Shows in the "News Corner" row on the wing page and in /news.

INSERT INTO "Post" (
  "id", "title", "slug", "type", "status",
  "excerpt", "content", "coverImage", "readingTimeMinutes",
  "publishedAt", "categoryId", "createdAt", "updatedAt"
) VALUES
  (
    'post_news_annual_day_2026',                       -- id: any unique text
    'Annual Day 2026 Lights Up the Campus',            -- title
    'annual-day-2026',                                 -- slug (must be unique)
    'NEWS',
    'PUBLISHED',
    'Over 600 students took the stage across music, dance and theatre.',
    '<p>Replace with the full HTML body of the article.</p>',
    '/assets/news/annual-day-2026.jpg',                -- coverImage, or NULL
    3,                                                 -- readingTimeMinutes
    TIMESTAMP '2026-08-01 10:00:00',                   -- publishedAt (sort key)
    (SELECT "id" FROM "Category" WHERE "slug" = 'all-school'),
    now(), now()
  ),
  (
    'post_news_junior_science_fair',
    'Junior School Science Fair Draws a Full House',
    'junior-science-fair-2026',
    'NEWS',
    'PUBLISHED',
    'Class III to VII presented 40 working models over two days.',
    '<p>Replace with the full HTML body of the article.</p>',
    NULL,
    2,
    TIMESTAMP '2026-07-24 09:30:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'junior-school'),
    now(), now()
  )
ON CONFLICT ("slug") DO UPDATE SET
  "title"              = EXCLUDED."title",
  "excerpt"            = EXCLUDED."excerpt",
  "content"            = EXCLUDED."content",
  "coverImage"         = EXCLUDED."coverImage",
  "readingTimeMinutes" = EXCLUDED."readingTimeMinutes",
  "status"             = EXCLUDED."status",
  "publishedAt"        = EXCLUDED."publishedAt",
  "categoryId"         = EXCLUDED."categoryId",
  "updatedAt"          = now();


-- ── EVENTS ──────────────────────────────────────────────────────────────────
-- Shows in the "Upcoming Events" row and in /events. "eventDate" must be in
-- the future or the row is filtered out; "publishedAt" is still used by the
-- /news detail page, so it is set as well.

INSERT INTO "Post" (
  "id", "title", "slug", "type", "status",
  "excerpt", "content", "coverImage", "readingTimeMinutes",
  "publishedAt", "eventDate", "categoryId", "createdAt", "updatedAt"
) VALUES
  (
    'post_event_open_day_sep_2026',
    'Open Day for Prospective Parents',
    'open-day-september-2026',
    'EVENT',
    'PUBLISHED',
    'Walk the campus, meet the mentors and sit in on a live class.',
    '<p>Replace with the full HTML body of the event listing.</p>',
    NULL,
    1,
    now(),
    TIMESTAMP '2026-09-12 09:00:00',                   -- eventDate: MUST be future
    (SELECT "id" FROM "Category" WHERE "slug" = 'all-school'),
    now(), now()
  ),
  (
    'post_event_foundation_orientation',
    'Foundation School Orientation',
    'foundation-orientation-2026',
    'EVENT',
    'PUBLISHED',
    'An introduction to the Early Years programme for new families.',
    '<p>Replace with the full HTML body of the event listing.</p>',
    NULL,
    1,
    now(),
    TIMESTAMP '2026-08-28 08:30:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'foundation-school'),
    now(), now()
  )
ON CONFLICT ("slug") DO UPDATE SET
  "title"       = EXCLUDED."title",
  "excerpt"     = EXCLUDED."excerpt",
  "content"     = EXCLUDED."content",
  "coverImage"  = EXCLUDED."coverImage",
  "status"      = EXCLUDED."status",
  "publishedAt" = EXCLUDED."publishedAt",
  "eventDate"   = EXCLUDED."eventDate",
  "categoryId"  = EXCLUDED."categoryId",
  "updatedAt"   = now();


-- ── UPDATING ROWS THAT ALREADY EXIST ────────────────────────────────────────
-- Always set "updatedAt" = now() by hand; there is no trigger for it.

-- Edit one item by slug.
-- UPDATE "Post"
-- SET "title"     = 'New headline',
--     "excerpt"   = 'New standfirst.',
--     "updatedAt" = now()
-- WHERE "slug" = 'annual-day-2026';

-- Push an event's date back.
-- UPDATE "Post"
-- SET "eventDate" = TIMESTAMP '2026-10-05 09:00:00',
--     "updatedAt" = now()
-- WHERE "slug" = 'open-day-september-2026' AND "type" = 'EVENT';

-- Publish a draft. publishedAt is the /news sort key, so backfill it if unset.
-- UPDATE "Post"
-- SET "status"      = 'PUBLISHED',
--     "publishedAt" = COALESCE("publishedAt", now()),
--     "updatedAt"   = now()
-- WHERE "slug" = 'junior-science-fair-2026';

-- Take an item off the site without deleting it.
-- UPDATE "Post" SET "status" = 'DRAFT', "updatedAt" = now()
-- WHERE "slug" = 'annual-day-2026';

-- Move an item to a different wing.
-- UPDATE "Post"
-- SET "categoryId" = (SELECT "id" FROM "Category" WHERE "slug" = 'senior-school'),
--     "updatedAt"  = now()
-- WHERE "slug" = 'annual-day-2026';


-- ── VERIFICATION ────────────────────────────────────────────────────────────
-- Mirrors getWingNews() / getWingEvents(). Swap 'junior-school' for the wing
-- you are checking; these are the exact rows that page will render.

SELECT 'news' AS kind, p."title", p."publishedAt" AS shown_date, c."slug" AS category
FROM "Post" p
JOIN "Category" c ON c."id" = p."categoryId"
WHERE p."status" = 'PUBLISHED'
  AND p."type"   = 'NEWS'
  AND c."slug" IN ('junior-school', 'all-school')
ORDER BY p."publishedAt" DESC
LIMIT 4;

SELECT 'event' AS kind, p."title", p."eventDate" AS shown_date, c."slug" AS category
FROM "Post" p
JOIN "Category" c ON c."id" = p."categoryId"
WHERE p."status"    = 'PUBLISHED'
  AND p."type"      = 'EVENT'
  AND p."eventDate" >= now()
  AND c."slug" IN ('junior-school', 'all-school')
ORDER BY p."eventDate" ASC
LIMIT 4;

-- Rows that will silently never appear — a category that is not a wing
-- category, a missing category, an event with no date, or one already past.
SELECT p."slug", p."type", p."status", p."eventDate", c."slug" AS category
FROM "Post" p
LEFT JOIN "Category" c ON c."id" = p."categoryId"
WHERE p."status" = 'PUBLISHED'
  AND (
    c."slug" IS NULL
    OR c."slug" NOT IN ('foundation-school','junior-school','senior-school','all-school')
    OR (p."type" = 'EVENT' AND (p."eventDate" IS NULL OR p."eventDate" < now()))
    OR (p."type" = 'NEWS'  AND p."publishedAt" IS NULL)
  );


-- ── AFTER RUNNING ───────────────────────────────────────────────────────────
-- The public queries are cached (unstable_cache, revalidate: 3600, tag
-- "posts"). Saving through /admin calls revalidateTag() for you; raw SQL does
-- not, so a change here can take up to an hour to show. To see it now, either
-- restart the app, or open any post in /admin and save it — that fires
-- revalidatePublic(), which clears the tag for every wing page at once.
