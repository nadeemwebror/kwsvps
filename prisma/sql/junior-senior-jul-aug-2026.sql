-- Junior School (Grades 3–7) and Senior School (Grades 8–10)
-- July–August 2026 calendars, split into news and events by date.
--
-- Run against the app database, e.g.
--   psql "$DATABASE_URL" -f prisma/sql/junior-senior-jul-aug-2026.sql
--
-- Safe to re-run: ON CONFLICT ("slug") DO UPDATE throughout.
--
-- Prerequisite: prisma/sql/add-wing-categories.sql must have been run.
-- Run AFTER foundation-july-2026.sql if you are running that one at all —
-- section 1 below adopts a row that file creates (see the note there).
--
-- ---------------------------------------------------------------------------
-- SPLIT RULE (as requested: "based upon date time"). Today is 5 Aug 2026.
--   dated on or before 5 Aug  → 'NEWS',  sorts on "publishedAt" DESC
--   dated after 5 Aug         → 'EVENT', sorts on "eventDate" ASC and is
--                               hidden once its date passes
--
-- The cutoff is baked into the type of each row below, not computed. If you
-- run this months from now, the August EVENT rows will have gone quiet — see
-- "RETIRING PAST EVENTS" at the bottom to sweep them into news.
--
-- Grade ranges → category (src/lib/wing-categories.ts):
--   Nursery–II  foundation-school     III–VII  junior-school
--   VIII–XII    senior-school         all wings  all-school
-- ---------------------------------------------------------------------------


-- ═══ 1. WHOLE-SCHOOL ════════════════════════════════════════════════════════
-- "School Reopens After Summer Break" arrived in all three wing lists — as
-- plain text in the Foundation list, "3-7" in the Junior list, and "Nur - 10"
-- in the Senior list. That last range is the whole school, so this is one
-- event, not three. Filed once under 'all-school', which renders it on the
-- Foundation, Junior and Senior pages simultaneously without duplicating it
-- across /news.
--
-- The slug matches the row foundation-july-2026.sql creates, so this
-- statement ADOPTS that row and re-points it to all-school if you already ran
-- that file, or creates it outright if you did not. Either way you end up
-- with exactly one reopening post. No junior/senior copies are inserted.

INSERT INTO "Post" (
  "id", "title", "slug", "type", "status",
  "excerpt", "content", "coverImage", "readingTimeMinutes",
  "publishedAt", "categoryId", "createdAt", "updatedAt"
) VALUES
  (
    'post_all_2026_07_01_reopen',
    'School Reopens After Summer Break',
    'school-reopens-after-summer-break-july-2026',
    'NEWS', 'PUBLISHED',
    'School reopened for the new session on Wednesday, 1 July 2026, for Nursery to Grade 10.',
    '<p>School reopened for the new session on Wednesday, 1 July 2026, for Nursery to Grade 10.</p>',
    NULL, 1,
    TIMESTAMP '2026-07-01 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'all-school'),
    now(), now()
  )
ON CONFLICT ("slug") DO UPDATE SET
  "title"       = EXCLUDED."title",
  "excerpt"     = EXCLUDED."excerpt",
  "content"     = EXCLUDED."content",
  "publishedAt" = EXCLUDED."publishedAt",
  "categoryId"  = EXCLUDED."categoryId",   -- re-points foundation → all-school
  "updatedAt"   = now();


-- ═══ 2. JUNIOR SCHOOL — NEWS (already happened) ═════════════════════════════

INSERT INTO "Post" (
  "id", "title", "slug", "type", "status",
  "excerpt", "content", "coverImage", "readingTimeMinutes",
  "publishedAt", "categoryId", "createdAt", "updatedAt"
) VALUES
  (
    'post_jnr_2026_07_10_investiture',
    'Investiture Ceremony',
    'investiture-ceremony-junior-july-2026',
    'NEWS', 'PUBLISHED',
    'The Junior School Investiture Ceremony was held on Friday, 10 July 2026.',
    '<p>The Junior School Investiture Ceremony was held on Friday, 10 July 2026.</p>',
    NULL, 1,
    TIMESTAMP '2026-07-10 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'junior-school'),
    now(), now()
  ),
  (
    'post_jnr_2026_07_11_science_centre',
    'Excursion: National Science Centre — Grades 3 to 5',
    'excursion-national-science-centre-grades-3-5',
    'NEWS', 'PUBLISHED',
    'Grades 3 to 5 visited the National Science Centre on Saturday, 11 July 2026.',
    '<p>Grades 3 to 5 visited the National Science Centre on Saturday, 11 July 2026.</p>',
    NULL, 1,
    TIMESTAMP '2026-07-11 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'junior-school'),
    now(), now()
  ),
  (
    'post_jnr_2026_07_31_mun_6_8',
    'KWS MUN (Model United Nations) — Grades 6 to 8',
    'kws-mun-grades-6-8-july-2026',
    'NEWS', 'PUBLISHED',
    'Grades 6 to 8 took part in KWS MUN on Friday, 31 July 2026.',
    '<p>Grades 6 to 8 took part in the KWS Model United Nations on Friday, 31 July 2026.</p>',
    NULL, 1,
    TIMESTAMP '2026-07-31 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'junior-school'),
    now(), now()
  ),
  (
    'post_jnr_2026_08_01_kechnovation',
    'Kechnovation',
    'kechnovation-junior-august-2026',
    'NEWS', 'PUBLISHED',
    NULL,                                  -- grade range was cut off in the source list
    '<p>Kechnovation, Saturday, 1 August 2026.</p>',
    NULL, 1,
    TIMESTAMP '2026-08-01 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'junior-school'),
    now(), now()
  ),
  (
    'post_jnr_2026_08_01_mun_4_7',
    'KWS MUN — Grades 4 to 7',
    'kws-mun-grades-4-7-august-2026',
    'NEWS', 'PUBLISHED',
    'Grades 4 to 7 took part in KWS MUN on Saturday, 1 August 2026.',
    '<p>Grades 4 to 7 took part in the KWS Model United Nations on Saturday, 1 August 2026.</p>',
    NULL, 1,
    TIMESTAMP '2026-08-01 09:30:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'junior-school'),
    now(), now()
  )
ON CONFLICT ("slug") DO UPDATE SET
  "title" = EXCLUDED."title", "excerpt" = EXCLUDED."excerpt",
  "content" = EXCLUDED."content", "type" = EXCLUDED."type",
  "status" = EXCLUDED."status", "publishedAt" = EXCLUDED."publishedAt",
  "categoryId" = EXCLUDED."categoryId", "updatedAt" = now();


-- ═══ 3. JUNIOR SCHOOL — EVENTS (still ahead) ════════════════════════════════

INSERT INTO "Post" (
  "id", "title", "slug", "type", "status",
  "excerpt", "content", "coverImage", "readingTimeMinutes",
  "publishedAt", "eventDate", "categoryId", "createdAt", "updatedAt"
) VALUES
  (
    'post_jnr_2026_08_07_quit_india',
    'Quit India Movement — Grades 3 to 7',
    'quit-india-movement-junior-2026',
    'EVENT', 'PUBLISHED',
    'Grades 3 to 7 mark the Quit India Movement on Friday, 7 August 2026.',
    '<p>Grades 3 to 7 mark the Quit India Movement on Friday, 7 August 2026.</p>',
    NULL, 1, now(),
    TIMESTAMP '2026-08-07 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'junior-school'),
    now(), now()
  ),
  (
    'post_jnr_2026_08_14_assembly_7a',
    'Assembly: Independence Day — Grade 7A',
    'assembly-independence-day-grade-7a',
    'EVENT', 'PUBLISHED',
    'Grade 7A presents the Independence Day assembly.',
    '<p>Grade 7A presents the Independence Day assembly on Friday, 14 August 2026.</p>',
    NULL, 1, now(),
    TIMESTAMP '2026-08-14 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'junior-school'),
    now(), now()
  ),
  (
    'post_jnr_2026_08_14_patriotic_pa',
    'Patriotic PA Performances — Grades 3 to 7',
    'patriotic-pa-performances-junior-2026',
    'EVENT', 'PUBLISHED',
    'Grades 3 to 7 perform a patriotic showcase.',
    '<p>Grades 3 to 7 perform a patriotic showcase on Friday, 14 August 2026.</p>',
    NULL, 1, now(),
    TIMESTAMP '2026-08-14 09:30:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'junior-school'),
    now(), now()
  ),
  (
    'post_jnr_2026_08_19_assembly_7b',
    'Assembly: World Humanitarian Day — Grade 7B',
    'assembly-world-humanitarian-day-grade-7b',
    'EVENT', 'PUBLISHED',
    'Grade 7B presents the World Humanitarian Day assembly.',
    '<p>Grade 7B presents the World Humanitarian Day assembly on Wednesday, 19 August 2026.</p>',
    NULL, 1, now(),
    TIMESTAMP '2026-08-19 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'junior-school'),
    now(), now()
  ),
  (
    'post_jnr_2026_08_22_lc2',
    'Learning Cycle 2 Culmination — Grades 3 to 7',
    'learning-cycle-2-culmination-junior-august-2026',
    'EVENT', 'PUBLISHED',
    'Grades 3 to 7 close Learning Cycle 2.',
    '<p>Grades 3 to 7 close Learning Cycle 2 on Saturday, 22 August 2026.</p>',
    NULL, 1, now(),
    TIMESTAMP '2026-08-22 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'junior-school'),
    now(), now()
  ),
  (
    'post_jnr_2026_08_22_pbl',
    'Project Based Learning Presentation — Grades 3 to 7',
    'project-based-learning-presentation-junior-2026',
    'EVENT', 'PUBLISHED',
    'Grades 3 to 7 present their Project Based Learning work.',
    '<p>Grades 3 to 7 present their Project Based Learning work on Saturday, 22 August 2026.</p>',
    NULL, 1, now(),
    TIMESTAMP '2026-08-22 09:30:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'junior-school'),
    now(), now()
  )
ON CONFLICT ("slug") DO UPDATE SET
  "title" = EXCLUDED."title", "excerpt" = EXCLUDED."excerpt",
  "content" = EXCLUDED."content", "type" = EXCLUDED."type",
  "status" = EXCLUDED."status", "eventDate" = EXCLUDED."eventDate",
  "categoryId" = EXCLUDED."categoryId", "updatedAt" = now();


-- ═══ 4. SENIOR SCHOOL — NEWS (already happened) ═════════════════════════════

INSERT INTO "Post" (
  "id", "title", "slug", "type", "status",
  "excerpt", "content", "coverImage", "readingTimeMinutes",
  "publishedAt", "categoryId", "createdAt", "updatedAt"
) VALUES
  (
    'post_snr_2026_07_10_investiture',
    'Investiture Ceremony — Grades 8 to 10',
    'investiture-ceremony-senior-july-2026',
    'NEWS', 'PUBLISHED',
    'The Senior School Investiture Ceremony was held on Friday, 10 July 2026.',
    '<p>The Senior School Investiture Ceremony was held on Friday, 10 July 2026, for Grades 8 to 10.</p>',
    NULL, 1,
    TIMESTAMP '2026-07-10 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'senior-school'),
    now(), now()
  ),
  (
    'post_snr_2026_07_10_assembly_9b',
    'Assembly: World Population Day — Grade 9B',
    'assembly-world-population-day-grade-9b',
    'NEWS', 'PUBLISHED',
    'Grade 9B presented the World Population Day assembly.',
    '<p>Grade 9B presented the World Population Day assembly on Friday, 10 July 2026.</p>',
    NULL, 1,
    TIMESTAMP '2026-07-10 09:30:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'senior-school'),
    now(), now()
  ),
  (
    'post_snr_2026_07_24_kargil',
    'Assembly: Kargil Vijay Diwas — Grade 8A',
    'assembly-kargil-vijay-diwas-grade-8a',
    'NEWS', 'PUBLISHED',
    'Grade 8A presented the Kargil Vijay Diwas assembly.',
    '<p>Grade 8A presented the Kargil Vijay Diwas assembly on Friday, 24 July 2026.</p>',
    NULL, 1,
    TIMESTAMP '2026-07-24 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'senior-school'),
    now(), now()
  ),
  (
    'post_snr_2026_07_31_kechnovation',
    'Kechnovation',
    'kechnovation-senior-july-2026',
    'NEWS', 'PUBLISHED',
    NULL,                                  -- no grade range or detail supplied
    '<p>Kechnovation, Friday, 31 July 2026.</p>',
    NULL, 1,
    TIMESTAMP '2026-07-31 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'senior-school'),
    now(), now()
  ),
  (
    'post_snr_2026_07_31_mun_8_9',
    'KWS MUN — Grades 8 to 9',
    'kws-mun-grades-8-9-july-2026',
    'NEWS', 'PUBLISHED',
    'Grades 8 to 9 took part in KWS MUN on Friday, 31 July 2026.',
    '<p>Grades 8 to 9 took part in the KWS Model United Nations on Friday, 31 July 2026.</p>',
    NULL, 1,
    TIMESTAMP '2026-07-31 09:30:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'senior-school'),
    now(), now()
  ),
  (
    'post_snr_2026_08_01_mun_8_10',
    'KWS MUN — Grades 8 to 10',
    'kws-mun-grades-8-10-august-2026',
    'NEWS', 'PUBLISHED',
    'Grades 8 to 10 took part in KWS MUN on Saturday, 1 August 2026.',
    '<p>Grades 8 to 10 took part in the KWS Model United Nations on Saturday, 1 August 2026.</p>',
    NULL, 1,
    TIMESTAMP '2026-08-01 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'senior-school'),
    now(), now()
  )
ON CONFLICT ("slug") DO UPDATE SET
  "title" = EXCLUDED."title", "excerpt" = EXCLUDED."excerpt",
  "content" = EXCLUDED."content", "type" = EXCLUDED."type",
  "status" = EXCLUDED."status", "publishedAt" = EXCLUDED."publishedAt",
  "categoryId" = EXCLUDED."categoryId", "updatedAt" = now();


-- ═══ 5. SENIOR SCHOOL — EVENTS (still ahead) ════════════════════════════════

INSERT INTO "Post" (
  "id", "title", "slug", "type", "status",
  "excerpt", "content", "coverImage", "readingTimeMinutes",
  "publishedAt", "eventDate", "categoryId", "createdAt", "updatedAt"
) VALUES
  (
    'post_snr_2026_08_07_quit_india',
    'Quit India Movement — Grades 8 to 10',
    'quit-india-movement-senior-2026',
    'EVENT', 'PUBLISHED',
    'Grades 8 to 10 mark the Quit India Movement on Friday, 7 August 2026.',
    '<p>Grades 8 to 10 mark the Quit India Movement on Friday, 7 August 2026.</p>',
    NULL, 1, now(),
    TIMESTAMP '2026-08-07 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'senior-school'),
    now(), now()
  ),
  (
    'post_snr_2026_08_14_patriotic_pa',
    'Patriotic PA Performances — Grades 8 to 10',
    'patriotic-pa-performances-senior-2026',
    'EVENT', 'PUBLISHED',
    'Grades 8 to 10 perform a patriotic showcase.',
    '<p>Grades 8 to 10 perform a patriotic showcase on Friday, 14 August 2026.</p>',
    NULL, 1, now(),
    TIMESTAMP '2026-08-14 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'senior-school'),
    now(), now()
  ),
  (
    'post_snr_2026_08_22_lc2',
    'Learning Cycle 2 Culmination — Grades 8 to 10',
    'learning-cycle-2-culmination-senior-august-2026',
    'EVENT', 'PUBLISHED',
    'Grades 8 to 10 close Learning Cycle 2.',
    '<p>Grades 8 to 10 close Learning Cycle 2 on Saturday, 22 August 2026.</p>',
    NULL, 1, now(),
    TIMESTAMP '2026-08-22 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'senior-school'),
    now(), now()
  ),
  (
    'post_snr_2026_08_22_pbl',
    'Project Based Learning Presentation — Grades 8 to 10',
    'project-based-learning-presentation-senior-2026',
    'EVENT', 'PUBLISHED',
    'Grades 8 to 10 present their Project Based Learning work.',
    '<p>Grades 8 to 10 present their Project Based Learning work on Saturday, 22 August 2026.</p>',
    NULL, 1, now(),
    TIMESTAMP '2026-08-22 09:30:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'senior-school'),
    now(), now()
  ),
  (
    'post_snr_2026_08_27_sports_day',
    'National Sports Day Celebration — Grades 8 to 10',
    'national-sports-day-celebration-senior-2026',
    'EVENT', 'PUBLISHED',
    'Grades 8 to 10 celebrate National Sports Day on Thursday, 27 August 2026.',
    '<p>Grades 8 to 10 celebrate National Sports Day on Thursday, 27 August 2026.</p>',
    NULL, 1, now(),
    TIMESTAMP '2026-08-27 09:00:00',
    (SELECT "id" FROM "Category" WHERE "slug" = 'senior-school'),
    now(), now()
  )
ON CONFLICT ("slug") DO UPDATE SET
  "title" = EXCLUDED."title", "excerpt" = EXCLUDED."excerpt",
  "content" = EXCLUDED."content", "type" = EXCLUDED."type",
  "status" = EXCLUDED."status", "eventDate" = EXCLUDED."eventDate",
  "categoryId" = EXCLUDED."categoryId", "updatedAt" = now();


-- ═══ VERIFICATION ═══════════════════════════════════════════════════════════
-- What each wing page renders. Swap the wing slug to check the other one.

-- Junior — News Corner (newest 4 of the row)
SELECT p."publishedAt", p."title", c."slug" AS category
FROM "Post" p JOIN "Category" c ON c."id" = p."categoryId"
WHERE p."status" = 'PUBLISHED' AND p."type" = 'NEWS'
  AND c."slug" IN ('junior-school', 'all-school')
ORDER BY p."publishedAt" DESC LIMIT 4;

-- Junior — Upcoming Events (soonest 4 of the row)
SELECT p."eventDate", p."title", c."slug" AS category
FROM "Post" p JOIN "Category" c ON c."id" = p."categoryId"
WHERE p."status" = 'PUBLISHED' AND p."type" = 'EVENT' AND p."eventDate" >= now()
  AND c."slug" IN ('junior-school', 'all-school')
ORDER BY p."eventDate" ASC LIMIT 4;

-- Senior — News Corner
SELECT p."publishedAt", p."title", c."slug" AS category
FROM "Post" p JOIN "Category" c ON c."id" = p."categoryId"
WHERE p."status" = 'PUBLISHED' AND p."type" = 'NEWS'
  AND c."slug" IN ('senior-school', 'all-school')
ORDER BY p."publishedAt" DESC LIMIT 4;

-- Senior — Upcoming Events
SELECT p."eventDate", p."title", c."slug" AS category
FROM "Post" p JOIN "Category" c ON c."id" = p."categoryId"
WHERE p."status" = 'PUBLISHED' AND p."type" = 'EVENT' AND p."eventDate" >= now()
  AND c."slug" IN ('senior-school', 'all-school')
ORDER BY p."eventDate" ASC LIMIT 4;

-- Exactly one reopening row, on all-school. Expect 1.
SELECT count(*) AS reopening_rows FROM "Post"
WHERE "slug" LIKE 'school-reopens%';


-- ═══ RETIRING PAST EVENTS ═══════════════════════════════════════════════════
-- Events vanish from the site once their date passes but stay in the table.
-- To turn everything that has already happened into permanent news, dated on
-- the day it happened:
--
-- UPDATE "Post"
-- SET "type"        = 'NEWS',
--     "publishedAt" = "eventDate",
--     "updatedAt"   = now()
-- WHERE "type" = 'EVENT' AND "eventDate" < now();


-- ═══ AFTER RUNNING ══════════════════════════════════════════════════════════
-- Public queries are cached (unstable_cache, revalidate: 3600, tag "posts").
-- Raw SQL cannot call revalidateTag(), so changes can take up to an hour to
-- show. Restart the app, or open any post in /admin and save it.
