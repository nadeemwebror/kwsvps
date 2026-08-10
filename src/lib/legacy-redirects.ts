/**
 * Redirects from the old WordPress site (khaitanworld.com) to this one.
 *
 * The new site launches on the same domain, so every old URL that is not
 * mapped here becomes a 404 — inbound links, search results, printed material.
 * Sources were taken from the live WordPress sitemaps, not guessed:
 *   /page-sitemap.xml    82 pages
 *   /post-sitemap.xml    40 blog posts (root level)
 *   /wbrcpt-sitemap.xml  79 PR-news articles under /school/
 *   /category-sitemap.xml
 *
 * Trailing slashes: every WordPress URL ends in "/". Next has trailingSlash
 * false by default, so it strips the slash before matching these sources.
 *
 * permanent: true  (308) — settled destination, pass ranking on.
 * permanent: false (307) — destination may yet change.
 */

export interface LegacyRedirect {
  source: string;
  destination: string;
  permanent: boolean;
}

const to = (
  sources: string[],
  destination: string,
  permanent = true,
): LegacyRedirect[] => sources.map((source) => ({ source, destination, permanent }));

/* Blog posts that were migrated into the CMS keep their own article. Only one
   changed slug on the way across. */
const MIGRATED_POSTS: LegacyRedirect[] = [
  /* These two did not survive the migration. Both the old root-level slug and
     the /news/ article are redirected, and they point straight at the
     destination rather than hopping through /news/… first. */
  ...to(
    [
      "/how-i-went-from-lazy-student-to-a-success",
      "/news/how-i-went-from-lazy-student-to-a-success-the-ultimate-guide",
    ],
    "/",
  ),
  /* A board-results piece, so it lands on the wing that sits those exams
     rather than the home page. */
  ...to(
    [
      "/can-i-score-95-above-in-10th-boards",
      "/news/can-i-score-95-above-in-10th-boards",
    ],
    "/academics/senior-school",
  ),
  {
    source: "/how-much-screen-time-is-too-much-for-kids",
    destination: "/news/how-much-screen-time-is-too-much-for-kids",
    permanent: true,
  },
];

/* The remaining blog posts were not migrated — send them to the listing
   rather than leaving 37 dead URLs. */
const UNMIGRATED_POSTS: string[] = [
  "/how-do-you-balance-your-academics-and-fitness",
  "/which-board-is-better-in-india-cbse-or-icse",
  "/how-do-i-concentrate-on-studying-and-not-get-distracted",
  "/best-laptop-for-8th-class-students",
  "/logic-and-creativity-while-writing",
  "/school-lunch-ideas-for-high-schoolers",
  "/how-to-pass-an-exam-without-studying-for-a-full-year",
  "/best-websites-to-learn-coding-for-free-for-students",
  "/is-studying-at-night-or-early-morning-better",
  "/what-is-time-management-for-students",
  "/how-do-you-deal-with-academic-stress",
  "/best-study-websites-for-students",
  "/45-mind-teasers-for-students",
  "/is-studying-in-cbse-better-than-state-board-matric-in-the-long-run",
  "/nurturing-building-your-inner-confidence",
  "/20-amazing-science-experiments-to-do-at-home",
  "/best-self-help-books-for-students",
  "/yoga-for-students-to-increase-concentration",
  "/study-time-table-for-students",
  "/6-parenting-tips-its-not-as-difficult-as-you-think",
  "/a-guide-to-effective-task-management",
  "/techniques-to-overcome-challenges-strategies-to-become-resilient",
  "/enjoy-volunteering-help-other-people-and-make-an-impact-in-society",
  "/benefits-of-keeping-your-body-fit-through-yoga-and-exercise",
  "/how-to-build-good-friendships-the-art-of-making-friends",
  "/the-national-education-policy-globalisation-of-indian-institutions",
  "/how-can-a-school-bring-kids-education-revolution",
  "/why-should-schools-follow-learning-with-fun-activities-technique",
  "/which-is-the-best-syllabus-for-the-holistic-progress-of-your-child",
  "/top-10-cbse-schools-in-ghaziabad-india",
  "/how-to-be-calm-and-confident-in-front-of-an-audience",
  "/how-book-reading-helps-in-strengthening-your-skills-in-life-and-imagination",
  "/top-5-schools-for-online-learning-in-delhi-ncr",
  "/best-international-and-private-school-in-ghaziabad",
  "/what-i-need-in-a-school-for-my-child-2",
  "/school-level-tedx-in-delhi-ncr",
  "/using-social-media-for-learning-in-school",
];

export const LEGACY_REDIRECTS: LegacyRedirect[] = [
  /* ── Guiding Principles (was three separate pages) ────────────────── */
  ...to(
    ["/our-purpose", "/our-commitment", "/our-approach", "/co-scholastic"],
    "/about/guiding-principles",
  ),

  /* ── About / people ───────────────────────────────────────────────── */
  ...to(["/who-we-are"], "/about/who-we-are"),
  ...to(["/message-from-the-chairman"], "/about/chairman-message"),
  ...to(["/message-from-the-directors"], "/about/directors-message"),
  ...to(["/our-advisors"], "/about/advisors"),
  ...to(["/our-leaders", "/principal"], "/about/leadership"),
  ...to(["/our-community"], "/about/our-community"),
  ...to(["/parent-connect"], "/about/our-community/parents-as-partners"),
  // The typo is in the live WordPress URL — keep it exactly.
  ...to(["/professnional-development"], "/about/our-community/mentor-empowerment"),
  ...to(["/our-spaces"], "/about/our-spaces"),
  ...to(["/faqs"], "/about/faqs"),
  ...to(["/kws-walkthrough"], "/campus-tour"),
  ...to(["/contact-us"], "/contact"),

  /* ── Academics ────────────────────────────────────────────────────── */
  ...to(
    ["/foundation-school", "/foundational-years-kws"],
    "/academics/foundation-school",
  ),
  ...to(["/preparatory-school", "/middle-school"], "/academics/junior-school"),
  ...to(["/sports-at-kws", "/testimonial/sportsachievements"], "/academics/sports"),
  // WordPress filed these under a "testimonial" post type; they were listing
  // pages rather than testimonials, so they land on the sections that carry
  // that content now.
  ...to(["/testimonial/latest-updates"], "/achievements"),
  ...to(["/dance-music", "/drama-theatre"], "/academics/performing-arts"),
  ...to(["/innovation"], "/academics/digital-literacy"),
  ...to(["/hobby-clubs"], "/enrichment-clubs"),
  ...to(["/learning-beyond-classroom-kws"], "/outbound-adventures"),
  ...to(["/nutrition", "/wellbeing-khaitan"], "/wellbeing"),
  ...to(["/sewa-kws"], "/community-outreach"),

  /* ── Admissions & forms ───────────────────────────────────────────── */
  ...to(
    [
      "/enquiry-form",
      "/walk-in-form",
      "/info-session",
      "/brochure",
      "/enquiry-thank-you",
    ],
    "/admissions/enquiry",
  ),

  /* ── Statutory compliance page and its documents ──────────────────── */
  ...to(
    [
      "/statutory-compliances",
      "/deo-certificate",
      "/noc-by-cbse-2005",
      "/smc-of-kws",
      "/certificate-of-registration-of-societies",
      "/certificate-of-school-recognition",
      "/board-result",
      "/kws-calendar-2024-2025",
      // /docs/<slug> is handled by a wildcard in next.config.ts, which sends
      // each one to its own document page rather than this index.
    ],
    "/about/statutory-compliances",
  ),

  /* ── Gallery (the old site had two) ───────────────────────────────── */
  ...to(
    [
      "/gallery2",
      "/gallery2/sports",
      "/gallery2/parent-walk-in",
      "/gallery2/infrastructure",
      // Not in any sitemap — it 404s on WordPress today, but the URL is still
      // in circulation, so it is worth catching rather than leaving to 404
      // twice over.
      "/wbr/gallery",
    ],
    // Straight to /awards: /gallery is itself redirected there now, and
    // pointing here would send these through two hops.
    "/awards",
  ),

  /* ── News: PR articles, blog and category archives ────────────────── */
  ...MIGRATED_POSTS,
  ...to(UNMIGRATED_POSTS, "/news"),
  // 79 PR-news articles lived under the "wbrcpt" custom post type.
  ...to(["/school", "/school/:slug"], "/news"),
  /* Category archives go home rather than to /news. A wildcard, because these
     paginate — /category/<term>/page/2 — and a single-segment rule left every
     page but the first 404ing. */
  ...to(["/category", "/category/:path*"], "/"),
  /* The brochure was published through a flip-book plugin that has no
     equivalent here. */
  ...to(["/3d-flip-book", "/3d-flip-book/:path*"], "/"),
  ...to(["/student-led-conference-2023", "/guru-purab-wisdom-and-joy"], "/news"),

  /* ── Local-SEO landing pages ──────────────────────────────────────────
     No equivalent page exists yet. 307 rather than 308 so these can be
     rebuilt and re-pointed later without search engines having cached a
     permanent move to the homepage. */
  ...to(
    [
      "/cbse-school-ndc-ghaziabad",
      "/cbse-school-chhapraula-ghaziabad",
      "/cbse-school-mohan-nagar-ghaziabad",
      "/cbse-school-raj-nagar-extension-ghaziabad",
      "/cbse-school-govindpuram",
      "/international-school-ghaziabad",
    ],
    "/",
    false,
  ),

  /* ── Abandoned WordPress drafts and test pages ────────────────────── */
  ...to(
    [
      "/test-21july",
      "/test-14mar",
      "/test-resul",
      "/home-old-usefull-design",
      "/home-test-28apr",
      "/home-test-10nov",
      "/enquiry-form-test-4apr",
      "/enquiry-thank-you-test-21oct",
      "/enquiry-form-zoho-elementor-form",
      "/home-chatbot",
      "/old-chatbot",
      "/home-psd-design-mobile",
      "/home-psd-design-desktop",
    ],
    "/",
  ),

  /* ── No equivalent page yet; parked on the closest thing ──────────────
     Raised with the client — /privacy-policy in particular is worth
     recreating rather than redirecting. */
  ...to(["/career"], "/contact", false),
  ...to(["/privacy-policy"], "/", false),
  ...to(["/safety-security-kws"], "/about/who-we-are", false),
  ...to(["/khaitan-world-school-parent-mobile-app"], "/", false),
];
