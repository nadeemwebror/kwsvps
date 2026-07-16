# Homepage Rebuild — Reference-Site Replication (2026-07-17)

Client-requested changes replicating the sample site
(https://khaitan-world-ghaziabad.vercel.app/) on the homepage.
Pre-change snapshot lives on the `freeze/pre-client-changes` branch.

## Fonts

- Added **Fraunces** (headings) and **Instrument Sans** (body) via
  `next/font/google` in `src/app/layout.tsx`, exposed as `--font-fraunces`
  and `--font-instrument`. Used only by the new reference-style sections;
  the rest of the site keeps its existing fonts.
- Shared `MarkerWord` component (`src/components/ui/MarkerWord.tsx`) renders
  the reference's red marker-swipe word treatment (`#8f151a` text over a
  `#c11f25`/16 rotated swipe).

## Reference palette

- Page base: `#faf7f2` (warm off-white) · cream bands: `#f2ece2`
- Card recipe (all new sections): `#faf7f2` fill, 1px `#211921`/12 border,
  20px radius, 1.6rem padding
- Icon circles: red `#bf1c23`/14 with `#8f151a` icon, gold `#9c712a`/14 with
  `#815b1f` icon
- Eyebrows: `#815b1f` (light bg) / `#b8996f` (dark bg), 11.5px, 700,
  uppercase, 0.18em tracking

## Homepage sections (top to bottom)

1. **Hero** (`Hero.tsx`) — ditto replica: Fraunces headline
   "Ghaziabad's first *boutique* school." with marker swipe, reference
   paragraph, 4 credential chips. Eyebrow + CTA buttons removed on request;
   content anchored toward the bottom. Video still local
   `kwsdesktopnew.mov` (reference's `hero-desktop.mp4` not downloaded).
2. **Academics** (`LearningPrograms.tsx`) — existing cards kept (slim
   charcoal/40 strip with title + class range; hover stretches card to 3.2×
   with centered title/description animation). Reference fonts applied.
   Hover content for the three wings comes from the reference cards
   (Foundation/Preparatory→Junior/Middle→Senior descriptions + red check
   bullets). New **Inclusion** card at the end (lorem, gray placeholder).
   **Beyond the classroom** cream pill row at the bottom — non-clickable
   lorem titles until sections are finalised (reference: Innovation Hub /
   Sports at KWS / Enrichment clubs).
3. **Our approach** (`OurApproach.tsx`) — cream band, image
   (`public/our-purspose.jpg`) + copy, three feature rows.
   "Explore our approach" button removed on request.
4. **Our commitment** (`OurCommitment.tsx`) — six pillar cards. Renames:
   Physical Wellness → **Sports & Physical Education**, Emotional
   Resilience → **Social Emotional Well-being**.
5. **Walk through the campus** (`WalkThroughCampus.tsx`) — full-viewport
   background video `public/videos/walkthrough-web.mp4`; playback gated by
   an IntersectionObserver (plays only while ≥25% visible).
6. **A legacy you can trust** (`WhyFamiliesChooseKws.tsx`) — four stat
   cards (50 yrs / 22,000+ / #1 / Nursery to IX).
7. **Families who chose Khaitan** (`FamiliesWhoChoseKhaitan.tsx`) — three
   portrait parent videos from `public/assets/parents/`, tap to play with
   sound (playing one pauses the others).
8. **The people behind the school** (`PeopleBehindSchool.tsx`) — three
   quote cards, 1060px grid, stepped heights (large/middle/small) matching
   the reference; middle card highlighted `#f0e9dc`.
9. **Recognitions** (`Recognitions.tsx`) — four recognition cards.
10. **Admission enquiry** (`AdmissionEnquiry.tsx`) — reference layout, but
    the right card embeds **Calendly**
    (`admission-khaitanworld/30min`) instead of the enquiry form.

## Removed from homepage

- FAQs section
- Safety & Security section
- Infra – The Third Teacher (YouTube video + Calendly CTA block)
- Voices of Trust (Testimonials)
- Old AdmissionCTA (replaced by Admission enquiry section)

(Components were not deleted — only removed from `src/app/(site)/page.tsx`.)

## Programs data (`src/lib/programs.ts`)

- New **Inclusion** program (`/academics/inclusion`), `group: "program"`,
  lorem content, no highlights, `PLACEHOLDER_IMAGE` hero. Cards render an
  "Image Placeholder" block (light gray `#dcd7cd`) when a program uses
  `PLACEHOLDER_IMAGE`.
- "Well-being Program" renamed to **Well-being** everywhere.

## Open items

- Hero background video: reference's `hero-desktop.mp4` + poster not yet
  downloaded (25 MB); still using local `kwsdesktopnew.mov`.
- Our approach image uses `public/our-purspose.jpg` (note filename typo).
- Site-wide `EnquiryCTA` strip still renders below the Admission enquiry
  section on the homepage (duplicate "Come and see the school" messaging) —
  pending decision.
- "Beyond the classroom" titles are lorem and non-clickable — pending
  clarity on the sections.
- Life @KWS sidebar remains behind `SHOW_LIFE_SIDEBAR = false` in
  `src/lib/constants.ts` — pending client decision.
- Reference palette applied to homepage only; other pages and site chrome
  (navbar/footer/EnquiryCTA) still use the previous gray/white theme.
