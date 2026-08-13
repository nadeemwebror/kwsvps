"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROGRAMS } from "@/lib/programs";
import { COMMUNITY_SECTIONS } from "@/lib/community";
import { takeExploreOrigin } from "@/lib/explore-origin";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

type ExploreLink = { label: string; href: string };
/** `id` names the section for the menu and the path overrides; `segments` are
    the URL prefixes that land on it by default. */
type ExploreSection = {
  id: string;
  segments: string[];
  title: string;
  links: ExploreLink[];
};

/** Programs kept out of the "Explore our academics" strip. */
const EXPLORE_EXCLUDED_SLUGS = ["special-education", "inclusion"];

/* Both sit at top-level routes rather than under /academics, so neither is part
   of PROGRAMS. The menu lists them inside Learning Programmes directly after
   Senior School, and the strip follows that order. */
const LEARNING_PROGRAMME_EXTRAS: ExploreLink[] = [
  { label: "Well-being & Counselling", href: "/wellbeing" },
  {
    label: "Socio-emotional Ethical Learning",
    href: "/socio-emotional-ethical-learning",
  },
];

const academicsLinks: ExploreLink[] = PROGRAMS.filter(
  (p) => p.isHomeVisible !== false && !EXPLORE_EXCLUDED_SLUGS.includes(p.slug)
).flatMap((p) => {
  const link = { label: p.title, href: `/academics/${p.slug}` };
  return p.slug === "senior-school" ? [link, ...LEARNING_PROGRAMME_EXTRAS] : [link];
});

// Which links show on a page is decided by the first URL segment, so every
// page inside a main section gets the same "Explore" block automatically.
const SECTIONS: ExploreSection[] = [
  {
    id: "about",
    segments: ["about"],
    title: "Explore About Us",
    links: [
      { label: "Who We Are", href: "/about/who-we-are" },
      { label: "Chairman's Message", href: "/about/chairman-message" },
      { label: "Executive Director's Message", href: "/about/directors-message" },
      { label: "Our Advisors", href: "/about/advisors" },
      { label: "Our Guiding Principles", href: "/about/guiding-principles" },
      { label: "Our Leadership", href: "/about/leadership" },
      ...COMMUNITY_SECTIONS.map((s) => ({
        label: s.title,
        href: `/about/our-community/${s.slug}`,
      })),
      { label: "Mandatory Public Disclosure", href: "/about/statutory-compliances/mandatory-public-disclosure" },
      { label: "Statutory Compliances", href: "/about/statutory-compliances" },
    ],
  },
  {
    id: "academics",
    // News sits at its own top-level route rather than under /academics, and
    // its listing is filtered by wing — a story belongs to Foundation, Junior
    // or Senior — so the strip a reader wants next is the programmes, not the
    // rest of school life. Covers the article pages under /news/… too, since
    // this matches on the first URL segment.
    segments: ["academics", "news"],
    title: "Explore our academics",
    // SEWA sits at /sewa rather than under /academics, so it isn't part of
    // PROGRAMS and is appended by hand. Well-being and SEEL are folded into
    // academicsLinks above, where the menu puts them.
    links: [...academicsLinks, { label: "SEWA", href: "/sewa" }],
  },
  {
    id: "admissions",
    segments: ["admissions"],
    title: "Explore Admissions",
    links: [
      { label: "Enquiry", href: "/admissions/enquiry" },
      { label: "Online Registration", href: "/admissions/online-registration" },
      { label: "Admissions Guidelines", href: "/admissions/guidelines" },
      { label: "Fee Structure", href: "/admissions/fee-structure" },
      { label: "Admission Procedure", href: "/admissions/procedure" },
      { label: "FAQs", href: "/about/faqs" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    id: "campus",
    segments: ["campus-tour"],
    title: "Explore Our Campus",
    links: [
      { label: "Our Spaces", href: "/about/our-spaces" },
      { label: "Campus Tour", href: "/campus-tour" },
    ],
  },
  {
    id: "awards",
    segments: ["awards", "achievements"],
    title: "Explore Awards & Achievements",
    links: [
      { label: "Awards", href: "/awards" },
      { label: "Achievements", href: "/achievements" },
    ],
  },
  {
    id: "life",
    segments: [
      "newsletters",
      // "gallery" is gone — the route was removed and now redirects to /awards.
      "enrichment-clubs",
      "wellbeing",
      "house-system",
      "student-leadership",
      "outbound-adventures",
      "socio-emotional-ethical-learning",
      "community-outreach",
    ],
    title: "Explore Life @KWS",
    links: [
      { label: "House System", href: "/house-system" },
      { label: "Student Leadership", href: "/student-leadership" },
      { label: "Outbound Adventures", href: "/outbound-adventures" },
      { label: "Newsletters", href: "/newsletters" },
      { label: "Kautukam", href: "/enrichment-clubs" },
      { label: "Community Outreach", href: "/community-outreach" },
      { label: "Well-being & Counselling", href: "/wellbeing" },
      { label: "Socio-emotional Ethical Learning", href: "/socio-emotional-ethical-learning" },
    ],
  },
];

/**
 * Pages whose Explore strip doesn't follow their own URL segment, named by
 * section id. Listing more than one means the page belongs to several sections;
 * the first is the default and `linksFor` picks between them.
 */
const PATH_SECTION_OVERRIDES: Record<string, string[]> = {
  // Lives under /about, but belongs with the campus pages
  "/about/our-spaces": ["campus"],
  // Also under /about by URL, but the questions are admissions questions — the
  // menu lists FAQs under ADMISSION, and so does the Admissions strip.
  "/about/faqs": ["admissions"],
  // A top-level route with no section of its own. Most people who reach it are
  // partway through enquiring, so the Admissions strip is what they want next.
  "/contact": ["admissions"],
  // Top-level route, but reached from the menu under Academics > Spirit
  "/sewa": ["academics"],
  // Both are listed under Academics *and* Life @KWS in the menu, so either
  // section can be the one the visitor is browsing. Academics leads: it's where
  // these two belong by default, and it's what a direct landing gets. A visitor
  // who arrived from Life @KWS is sent back there instead.
  "/wellbeing": ["academics", "life"],
  "/socio-emotional-ethical-learning": ["academics", "life"],
};

/**
 * Every section that claims this path, in priority order — the first is the
 * default. Resolved from the URL's first segment unless the path is listed in
 * PATH_SECTION_OVERRIDES.
 */
function sectionsFor(pathname: string): ExploreSection[] {
  const ids = PATH_SECTION_OVERRIDES[pathname];
  if (ids) {
    return ids
      .map((id) => SECTIONS.find((s) => s.id === id))
      .filter((section): section is ExploreSection => section !== undefined);
  }

  const segment = pathname.split("/").filter(Boolean)[0] ?? "";
  const section = SECTIONS.find((s) => s.segments.includes(segment));
  return section ? [section] : [];
}

/** Where the visitor came from, best evidence first. */
type ExploreOrigin = {
  /** Section id of the menu column they clicked, if they used the menu. */
  menu: string | null;
  /** The strip the previous page actually showed, if it showed one. */
  section: string | null;
  /** The path they were on before this one. */
  path: string | null;
};

/**
 * The sections the visitor was plausibly browsing before landing here. A menu
 * click names its section outright, so it settles the question. Failing that,
 * the strip the previous page displayed carries the answer forward — that page
 * may itself have belonged to two sections, and re-deriving from its URL would
 * lose which of the two the visitor was actually looking at. The previous path
 * is the last resort, for the first navigation of a visit.
 */
function originSections({ menu, section, path }: ExploreOrigin): ExploreSection[] {
  const id = menu ?? section;
  if (id) {
    const named = SECTIONS.find((s) => s.id === id);
    return named ? [named] : [];
  }
  return path ? sectionsFor(path) : [];
}

/**
 * "Explore …" link strip shown above the site-wide enquiry CTA. Rendered once
 * in the (site) layout; hides the link for the page currently being viewed, and
 * renders nothing on pages outside the configured sections (home, search,
 * contact, …).
 *
 * A page can sit in two menus at once — Well-being and SEEL are listed under
 * both Academics and Life @KWS — so where more than one section claims it,
 * `origin` decides which strip they get back. Arriving from anywhere else, or
 * landing on the page directly, falls back to the first.
 */
function linksFor(pathname: string, origin: ExploreOrigin) {
  const candidates = sectionsFor(pathname);
  if (candidates.length === 0) return null;

  const from = originSections(origin);
  const section = candidates.find((c) => from.includes(c)) ?? candidates[0];

  const links = section.links.filter((l) => l.href !== pathname);
  return links.length > 0 ? { section, links } : null;
}

/**
 * True when this strip renders for the given path. The closing EnquiryCTA uses
 * it to pick the opposite background tone, so the bands keep alternating. Which
 * section wins doesn't change whether a strip shows, so this ignores origin.
 */
export function hasExploreLinks(pathname: string) {
  return linksFor(pathname, { menu: null, section: null, path: null }) !== null;
}

export default function ExploreLinks() {
  const pathname = usePathname();

  /* Where the visitor came from, for pages that belong to two sections.
     usePathname only ever reports the current route, so the previous one is
     kept by hand: the refs hold it across renders while the state makes the
     strip re-render once the new route has settled. All are empty on a cold
     load — a visitor arriving from outside the site came through no menu. */
  const previousPath = useRef<string | null>(null);
  const previousSection = useRef<string | null>(null);
  const [origin, setOrigin] = useState<ExploreOrigin>({
    menu: null,
    section: null,
    path: null,
  });

  useEffect(() => {
    setOrigin({
      menu: takeExploreOrigin(),
      section: previousSection.current,
      path: previousPath.current,
    });
    previousPath.current = pathname;
  }, [pathname]);

  const resolved = linksFor(pathname, origin);

  /* Hand this page's answer to the next navigation. Recorded even when it is
     null — a page with no strip at all ends the trail, rather than leaving the
     last section to colour a later, unrelated page. Runs after the effect
     above, so the value read there is still the previous page's. */
  const resolvedId = resolved?.section.id ?? null;
  useEffect(() => {
    previousSection.current = resolvedId;
  }, [resolvedId]);

  if (!resolved) return null;

  const { section, links } = resolved;

  const [lead, ...rest] = section.title.split(" ");

  return (
    <section className="bg-[#faf7f2] py-7 sm:py-9 md:py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <motion.h2
          {...fadeUp}
          className="font-heading text-charcoal text-xl sm:text-2xl md:text-3xl font-bold tracking-tight mb-5 sm:mb-8"
        >
          {lead} <span className="text-maroon">{rest.join(" ")}</span>
        </motion.h2>

        {/* Two even columns on phones, free-flowing pills from sm up.
            Each pill is sized to its own label, so left to wrap on a narrow
            screen they fell one per line with a ragged right edge — the About
            strip alone ran 633px, most of a phone screen, for ten links. On a
            fixed two-column grid the same links take roughly half the height
            and line up, and the pill styling is unchanged. */}
        <motion.div
          {...fadeUp}
          className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="group inline-flex h-full min-h-11 w-full items-center justify-between gap-1.5 rounded-full border border-maroon/25 bg-light-gray px-3.5 py-2 text-[13px] font-medium leading-snug text-charcoal transition-all duration-300 hover:border-maroon hover:bg-maroon hover:text-white hover:shadow-md sm:w-auto sm:justify-start sm:gap-2 sm:px-5 sm:py-2.5 sm:text-[15px]"
            >
              {l.label}
              <ArrowUpRight
                size={15}
                className="shrink-0 text-maroon transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
              />
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
