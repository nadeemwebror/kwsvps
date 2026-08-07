"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROGRAMS } from "@/lib/programs";
import { COMMUNITY_SECTIONS } from "@/lib/community";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

type ExploreLink = { label: string; href: string };
type ExploreSection = { segments: string[]; title: string; links: ExploreLink[] };

/** Programs kept out of the "Explore our academics" strip. */
const EXPLORE_EXCLUDED_SLUGS = ["special-education", "inclusion"];

const academicsLinks: ExploreLink[] = PROGRAMS.filter(
  (p) => p.isHomeVisible !== false && !EXPLORE_EXCLUDED_SLUGS.includes(p.slug)
).map((p) => ({ label: p.title, href: `/academics/${p.slug}` }));

// Which links show on a page is decided by the first URL segment, so every
// page inside a main section gets the same "Explore" block automatically.
const SECTIONS: ExploreSection[] = [
  {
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
      { label: "Disclosure", href: "/about/statutory-compliances" },
    ],
  },
  {
    segments: ["academics"],
    title: "Explore our academics",
    // SEWA, Well-being and SEEL sit at top-level routes rather than under
    // /academics, so they aren't part of PROGRAMS and are appended by hand.
    links: [
      ...academicsLinks,
      { label: "SEWA", href: "/sewa" },
      { label: "Well-being & Counselling", href: "/wellbeing" },
      {
        label: "Socio-emotional Ethical Learning",
        href: "/socio-emotional-ethical-learning",
      },
    ],
  },
  {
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
    segments: ["campus-tour"],
    title: "Explore Our Campus",
    links: [
      { label: "Our Spaces", href: "/about/our-spaces" },
      { label: "Campus Tour", href: "/campus-tour" },
    ],
  },
  {
    segments: ["awards", "achievements"],
    title: "Explore Awards & Achievements",
    links: [
      { label: "Awards", href: "/awards" },
      { label: "Achievements", href: "/achievements" },
    ],
  },
  {
    segments: [
      "news",
      "newsletters",
      "gallery",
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
      { label: "News", href: "/news" },
      { label: "Newsletters", href: "/newsletters" },
      { label: "Gallery", href: "/gallery" },
      { label: "Kautukam", href: "/enrichment-clubs" },
      { label: "Community Outreach", href: "/community-outreach" },
      { label: "Well-being & Counselling", href: "/wellbeing" },
      { label: "Socio-emotional Ethical Learning", href: "/socio-emotional-ethical-learning" },
    ],
  },
];

/** Pages whose Explore strip doesn't follow their own URL segment. */
const PATH_SECTION_OVERRIDES: Record<string, string> = {
  // Lives under /about, but belongs with the campus pages
  "/about/our-spaces": "campus-tour",
  // Top-level route, but reached from the menu under Academics > Spirit
  "/sewa": "academics",
};

/**
 * "Explore …" link strip shown above the site-wide enquiry CTA. Rendered once
 * in the (site) layout; resolves its section from the URL's first segment —
 * unless the path is listed in PATH_SECTION_OVERRIDES — and hides the link for
 * the page currently being viewed. Renders nothing on pages outside the
 * configured sections (home, search, contact, …).
 */
function linksFor(pathname: string) {
  const segment =
    PATH_SECTION_OVERRIDES[pathname] ??
    pathname.split("/").filter(Boolean)[0] ??
    "";
  const section = SECTIONS.find((s) => s.segments.includes(segment));
  if (!section) return null;

  const links = section.links.filter((l) => l.href !== pathname);
  return links.length > 0 ? { section, links } : null;
}

/**
 * True when this strip renders for the given path. The closing EnquiryCTA uses
 * it to pick the opposite background tone, so the bands keep alternating.
 */
export function hasExploreLinks(pathname: string) {
  return linksFor(pathname) !== null;
}

export default function ExploreLinks() {
  const pathname = usePathname();
  const resolved = linksFor(pathname);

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
