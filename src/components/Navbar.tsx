"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { SCHOOL_NAME, SCHOOL_PHONE, SCHOOL_EMAIL, SOCIAL_LINKS, REGISTRATION_URL, ERP_URL } from "@/lib/constants";
import { setExploreOrigin } from "@/lib/explore-origin";

/* ═══════════════════════════════════════════════════════
   MENU DATA — Brentwood-style columns
   Order: About · Academics · Campus · Admission · Awards · Life@KWS
   ═══════════════════════════════════════════════════════ */
type MenuLinkItem = {
  label: string;
  href: string;
  hasArrow?: boolean;
  /** When present the row becomes an accordion instead of a link */
  children?: MenuLinkItem[];
  /**
   * Listed in the menu but its page does not exist yet — rendered as plain
   * text so it never navigates anywhere broken. Drop this flag once `href`
   * points at a real route.
   */
  pending?: boolean;
};
type MenuGroup = { heading: string; links: MenuLinkItem[] };
type MenuSection = {
  title: string;
  links?: MenuLinkItem[];
  groups?: MenuGroup[];
  /**
   * Explore-strip section this column corresponds to. Only needed on the two
   * columns that list the same page — Well-being and SEEL appear under both
   * ACADEMICS and LIFE @KWS — so the page can offer back the menu the visitor
   * actually came through. See lib/explore-origin.
   */
  exploreId?: string;
};

const leftSections: MenuSection[] = [
  {
    title: "ABOUT US",
    links: [
      { label: "Who We Are", href: "/about/who-we-are" },
      { label: "Chairman's Message", href: "/about/chairman-message" },
      { label: "Executive Director's Message", href: "/about/directors-message" },
      { label: "Our Advisors", href: "/about/advisors" },
      { label: "Our Guiding Principles", href: "/about/guiding-principles" },
      { label: "Our Leadership", href: "/about/leadership" },
      {
        label: "Our Community",
        href: "/about/our-community",
        children: [
          {
            label: "Mentor Empowerment",
            href: "/about/our-community/mentor-empowerment",
          },
          {
            label: "Parents as Partners",
            href: "/about/our-community/parents-as-partners",
          },
          {
            label: "Didi's and Bhaiyas",
            href: "/about/our-community/didis-and-bhaiyas",
          },
        ],
      },
      { label: "Mandatory Public Disclosure", href: "/about/statutory-compliances/mandatory-public-disclosure" },
      { label: "Statutory Compliances", href: "/about/statutory-compliances" },
   
    ],
  },
  {
    title: "ACADEMICS",
    exploreId: "academics",
    groups: [
      {
        heading: "Body",
        links: [
          { label: "Sports & Physical Education", href: "/academics/sports" },
        ],
      },
      {
        heading: "Mind",
        links: [
          {
            // Accordion — the wings are linked directly, there is no
            // programmes overview page in the menu.
            label: "Learning Programmes",
            href: "/academics/foundation-school",
            children: [
              { label: "Foundation School", href: "/academics/foundation-school" },
              { label: "Junior School", href: "/academics/junior-school" },
              { label: "Senior School", href: "/academics/senior-school" },
              // Both also listed under LIFE @KWS — they belong to the learning
              // programme and to school life, so each menu carries its own copy.
              { label: "Well-being & Counselling", href: "/wellbeing" },
              {
                label: "Socio-emotional Ethical Learning",
                href: "/socio-emotional-ethical-learning",
              },
            ],
          },
          { label: "Performing Arts", href: "/academics/performing-arts" },
          { label: "Visual Arts", href: "/academics/visual-arts" },
          { label: "Technology & Innovation", href: "/academics/digital-literacy" },
        ],
      },
      {
        heading: "Spirit",
        links: [
          // Same programme as Community Outreach under LIFE @KWS — /sewa is
          // the same page under its SEWA hero.
          { label: "SEWA", href: "/sewa" },
        ],
      },
    ],
  },
  {
    title: "CAMPUS",
    links: [
      { label: "Our Spaces", href: "/about/our-spaces" },
      { label: "Campus Tour", href: "/campus-tour" },
    ],
  },
];

const rightSections: MenuSection[] = [
  {
    title: "ADMISSION",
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
    title: "AWARDS",
    links: [
      { label: "Awards", href: "/awards" },
      { label: "Achievements", href: "/achievements" },
    ],
  },
  {
    title: "LIFE @KWS",
    exploreId: "life",
    links: [
      { label: "Newsletters", href: "/newsletters" },
      { label: "House System", href: "/house-system" },
      { label: "Student Leadership", href: "/student-leadership" },
      { label: "Outbound Adventures", href: "/outbound-adventures" },
      // Also under Academics > Mind > Learning Programmes — school life and
      // the learning programme both claim these, so both menus list them.
      { label: "Well-being & Counselling", href: "/wellbeing" },
      // Same page as SEWA under Academics > Spirit, listed here under its
      // outreach-facing name.
      { label: "Community Outreach", href: "/community-outreach" },
      { label: "Socio-emotional Ethical Learning", href: "/socio-emotional-ethical-learning" },
      // Kautukam is the new name for the existing Enrichment Clubs page.
      { label: "Kautukam", href: "/enrichment-clubs" },
    ],
  },
];

/* All sections combined for mobile accordion */
const allSections = [...leftSections, ...rightSections];

/**
 * Records which menu column a link was clicked in, so the Explore strip on the
 * destination can match it. One capture handler per column covers every link
 * inside, however deeply the accordions nest them. Ignores clicks that aren't
 * on a link — expanding a group shouldn't colour a navigation that never
 * happened.
 */
function exploreOriginHandler(exploreId: string | undefined) {
  if (!exploreId) return undefined;
  return (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a")) setExploreOrigin(exploreId);
  };
}

/* ── Social icons ── */
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-[16px] h-[16px]" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
);
const XTwitterIcon = () => (
  <svg viewBox="0 0 24 24" className="w-[16px] h-[16px]" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
);
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-[16px] h-[16px]" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
);
const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" className="w-[16px] h-[16px]" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
);
const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" className="w-[16px] h-[16px]" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
);

const socialIcons = [
  { Icon: FacebookIcon, href: SOCIAL_LINKS.facebook, label: "Facebook" },
  { Icon: InstagramIcon, href: SOCIAL_LINKS.instagram, label: "Instagram" },
  { Icon: LinkedinIcon, href: SOCIAL_LINKS.linkedin, label: "LinkedIn" },
  { Icon: YoutubeIcon, href: SOCIAL_LINKS.youtube, label: "YouTube" },
];

/* ── SVG icons ── */
const SearchIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const ChevronRightSmall = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);
const ChevronDownIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const HomeIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9.5L12 3l9 6.5" />
    <path d="M5 10v10a1 1 0 001 1h12a1 1 0 001-1V10" />
    <path d="M9 21v-6h6v6" />
  </svg>
);

const LogInIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
    <polyline points="10 17 15 12 10 7" />
    <line x1="15" y1="12" x2="3" y2="12" />
  </svg>
);

const MailIcon = ({ size = 13 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </svg>
);

const PhoneIcon = ({ size = 13 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.95.36 1.88.7 2.77a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.31-1.31a2 2 0 0 1 2.11-.45c.89.34 1.82.57 2.77.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const WhatsAppIcon = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.821 9.821 0 0 0 1.518 5.238l-.999 3.648 3.97-1.041zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.078 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
  </svg>
);

/* ═══════════════════════════════════════════════════════
   MENU LINK ITEM — shared between desktop columns
   ═══════════════════════════════════════════════════════ */
function MenuLink({ label, href, hasArrow, pending, onClose }: { label: string; href: string; hasArrow?: boolean; pending?: boolean; onClose: () => void }) {
  if (pending) {
    return (
      <span className="flex items-center justify-between py-[9px] border-b border-white/20 text-white/45 text-[14px] font-normal cursor-default">
        <span>{label}</span>
      </span>
    );
  }
  return (
    <Link
      href={href}
      onClick={onClose}
      className="flex items-center justify-between py-[9px] border-b border-white/20 text-white text-[14px] font-normal transition-transform duration-200 hover:translate-x-1.5 group"
    >
      <span>{label}</span>
      {hasArrow && (
        <span className="text-white/40 group-hover:text-white transition-colors">
          <ChevronRightSmall />
        </span>
      )}
    </Link>
  );
}

/* ═══════════════════════════════════════════════════════
   MENU COLUMN — a section title + links
   ═══════════════════════════════════════════════════════ */
/* ═══════════════════════════════════════════════════════
   NESTED MENU LINK — a link row that expands into sub-links,
   styled exactly like the ACADEMICS group headings ("Mind" etc.)
   ═══════════════════════════════════════════════════════ */
function NestedMenuLink({
  item,
  isOpen,
  onToggle,
  onClose,
}: {
  item: MenuLinkItem;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  return (
    <div>
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between py-[9px] border-b border-white/20 text-left group"
      >
        <span className="text-[14px] font-normal text-white">{item.label}</span>
        <span
          className={`text-white/40 group-hover:text-white transition-transform duration-200 ${
            isOpen ? "rotate-90" : ""
          }`}
        >
          <ChevronRightSmall />
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" as const }}
            className="overflow-hidden pl-3"
          >
            {(item.children ?? []).map((child) => (
              <MenuLink key={child.label} {...child} onClose={onClose} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MenuColumn({ section, onClose }: { section: MenuSection; onClose: () => void }) {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [openNested, setOpenNested] = useState<string | null>(null);
  return (
    <div onClickCapture={exploreOriginHandler(section.exploreId)}>
      <h3 className="text-[16px] md:text-[18px] font-extrabold tracking-[0.06em] uppercase text-white mb-3 font-heading">
        {section.title}
      </h3>
      {section.groups ? (
        <div>
          {section.groups.map((group) => {
            const isOpen = openGroup === group.heading;
            return (
              <div key={group.heading}>
                <button
                  onClick={() => setOpenGroup(isOpen ? null : group.heading)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between py-[9px] border-b border-white/20 text-left group"
                >
                  <span className="text-[14px] font-normal text-white group-hover:text-white transition-colors">
                    {group.heading}
                  </span>
                  <span
                    className={`text-white/40 group-hover:text-white transition-transform duration-200 ${
                      isOpen ? "rotate-90" : ""
                    }`}
                  >
                    <ChevronRightSmall />
                  </span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" as const }}
                      className="overflow-hidden pl-3"
                    >
                      {group.links.map((link) =>
                        link.children ? (
                          <NestedMenuLink
                            key={link.label}
                            item={link}
                            isOpen={openNested === link.label}
                            onToggle={() =>
                              setOpenNested(
                                openNested === link.label ? null : link.label
                              )
                            }
                            onClose={onClose}
                          />
                        ) : (
                          <MenuLink key={link.label} {...link} onClose={onClose} />
                        )
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      ) : (
        <div>
          {(section.links ?? []).map((link) =>
            link.children ? (
              <NestedMenuLink
                key={link.label}
                item={link}
                isOpen={openGroup === link.label}
                onToggle={() =>
                  setOpenGroup(openGroup === link.label ? null : link.label)
                }
                onClose={onClose}
              />
            ) : (
              <MenuLink key={link.label} {...link} onClose={onClose} />
            )
          )}
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   NAVBAR COMPONENT
   ═══════════════════════════════════════════════════════ */
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);
  const [expandedSubLink, setExpandedSubLink] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen || searchOpen) {
      document.body.style.overflow = "hidden";
    } else {
      
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen, searchOpen]);

  const toggleSection = (title: string) => {
    setExpandedSection(expandedSection === title ? null : title);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      setSearchOpen(false);
      setIsOpen(false);
      window.location.href = `/search?q=${encodeURIComponent(q)}`;
    }
  };

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      {/* ══════════════════════════════════════════════════
          DESKTOP RIGHT EDGE — compact, vertically-centered action tabs
          (Apply · Enquire · WhatsApp — same style, grouped)
          ══════════════════════════════════════════════════ */}
      <div className="hidden lg:flex fixed right-0 top-1/2 -translate-y-1/2 w-[52px] z-[60] flex-col gap-2">
        <a
          href={REGISTRATION_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-maroon hover:bg-maroon-dark transition-colors flex items-center justify-center py-6 text-white rounded-l-lg shadow-lg"
        >
          <span className="[writing-mode:vertical-rl] rotate-180 text-[12px] font-bold tracking-[0.22em] uppercase">
            Apply Now
          </span>
        </a>
        <a
          href="/admissions/enquiry"
          className="bg-taupe hover:bg-taupe-dark transition-colors flex items-center justify-center py-6 text-white rounded-l-lg shadow-lg"
        >
          <span className="[writing-mode:vertical-rl] rotate-180 text-[12px] font-bold tracking-[0.22em] uppercase">
            Enquire Now
          </span>
        </a>
        <a
          href="https://wa.me/919289121401"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="bg-[#25D366] hover:brightness-95 transition-all flex items-center justify-center py-4 text-white rounded-l-lg shadow-lg"
        >
          <WhatsAppIcon size={24} />
        </a>
      </div>

      {/* Floating WhatsApp button — mobile only */}
      <a
        href="https://wa.me/919289121401"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        /* Offset by the home-indicator inset so it is not half-hidden behind
           the gesture bar on modern iPhones. */
        className="lg:hidden fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-3 z-[70] w-12 h-12 rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
      >
        <WhatsAppIcon size={28} />
      </a>

      {/* ══════════════════════════════════════════════════
          TOP HEADER BAR — QE-style: contact (left) · logo (center) · actions (right)
          ══════════════════════════════════════════════════ */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-maroon shadow-md h-[var(--header-h)]"
      >
        {/* px-4 on the narrowest phones: at 320px the old px-6 left too little
            room for the logo plus three 44px touch targets, so the buttons were
            being squeezed to 20px wide by flex shrink. */}
        <div className="relative h-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-12 flex items-center gap-2">
          {/* Left — contact info (desktop) */}
          <div className="hidden lg:flex flex-col gap-1.5 text-white/85 text-[14px] leading-none z-10">
            <a href={`mailto:${SCHOOL_EMAIL}`} className="flex items-center gap-2 hover:text-white transition-colors">
              <MailIcon size={15} /> {SCHOOL_EMAIL}
            </a>
            {SCHOOL_PHONE.map((phone) => (
              <a key={phone} href={`tel:${phone}`} className="flex items-center gap-2 hover:text-white transition-colors">
                <PhoneIcon size={15} /> {phone}
              </a>
            ))}
          </div>

          {/* COBIS mark — sits between the contact block and the centred Khaitan
              logo, so it reads on the left of the bar. Kept to lg like the
              contact details it follows: below that the bar is already the
              Khaitan logo plus three 44px touch targets and the Microsoft mark,
              with nothing to spare on a 320px screen. */}
          {/* <Image
            src="/cobis_logo.png"
            alt="COBIS Affiliate School"
            width={833}
            height={300}
            priority
            className="hidden lg:block object-contain brightness-0 invert shrink-0 h-10 w-auto ml-4 xl:ml-6"
          /> */}

          {/* Center — Khaitan logo */}
          <Link
            href="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex min-w-0 flex-col items-center lg:absolute lg:left-1/2 lg:-translate-x-1/2"
          >
            <Image
              src="/kw_logo.png"
              alt={`${SCHOOL_NAME} logo`}
              width={457}
              height={120}
              priority
              /* `w-auto` matters: without it the image was stretched to fill
                 whatever the flex row left over — 451x48 at 768px against a
                 natural 3.81 aspect ratio, so the wordmark rendered visibly
                 squashed. Only the narrowest phones step down to h-8. */
              className="object-contain brightness-0 invert h-8 min-[380px]:h-10 md:h-12 w-auto max-w-full"
            />
            {/* Wide letter-spacing made this the widest thing in the bar on a
                320px screen; it tightens up until there is room for it. */}
            <span className="text-white/60 text-[8px] min-[380px]:text-[9px] md:text-[11px] tracking-[0.2em] min-[380px]:tracking-[0.35em] uppercase mt-1 -translate-x-1 min-[380px]:-translate-x-3 whitespace-nowrap">
              Ghaziabad, India
            </span>
          </Link>

          {/* Right — actions. `shrink-0` throughout: these are flex items next
              to a wide logo, and without it the browser resolved the overflow by
              squeezing the buttons (search fell to 20x36, the hamburger to
              25x40) rather than the image. */}
          <div className="ml-auto flex shrink-0 items-center gap-1 md:gap-2 z-10">
            <Link
              href="/"
              /* Dismiss the menu/search overlay too, otherwise it stays open
                 over the home page — and does nothing at all when already on it. */
              onClick={() => { closeMenu(); setSearchOpen(false); }}
              className="flex w-11 h-11 shrink-0 items-center justify-center text-white hover:text-white/70 transition-colors"
              aria-label="Home"
            >
              <HomeIcon />
            </Link>
            <button
              onClick={() => { setSearchOpen(!searchOpen); setIsOpen(false); }}
              className="w-11 h-11 shrink-0 flex items-center justify-center text-white hover:text-white/70 transition-colors"
              aria-label="Search"
            >
              <SearchIcon size={20} />
            </button>

            {/* Desktop — boxed MENU / CLOSE toggle */}
            <button
              onClick={() => { setIsOpen(!isOpen); setSearchOpen(false); }}
              className="hidden lg:flex shrink-0 items-center gap-2.5 border-2 border-white/70 hover:bg-white/10 px-4 py-2 text-white transition-colors"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              <span className="text-[12px] font-bold tracking-[0.18em] uppercase">
                {isOpen ? "Close" : "Menu"}
              </span>
              {isOpen ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <div className="w-[20px] flex flex-col gap-[4px]">
                  <span className="block h-[2px] w-full bg-current" />
                  <span className="block h-[2px] w-full bg-current" />
                  <span className="block h-[2px] w-full bg-current" />
                </div>
              )}
            </button>

            {/* Mobile — hamburger */}
            <button
              onClick={() => { setIsOpen(true); setSearchOpen(false); }}
              className="lg:hidden w-11 h-11 shrink-0 flex items-center justify-center text-white hover:text-white/70 transition-colors"
              aria-label="Open menu"
              aria-expanded={isOpen}
            >
              <div className="w-[25px] h-[18px] flex flex-col justify-between">
                <span className="block h-[2px] w-full bg-white" />
                <span className="block h-[2px] w-full bg-white" />
                <span className="block h-[2px] w-full bg-white" />
              </div>
            </button>

            {/* Cuepilot login — desktop only, next to MENU. Phones reach it
                from the drawer instead: the bar has no room for a fourth
                touch target beside the logo. */}
            <a
              href={ERP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:flex shrink-0 items-center gap-2.5 border-2 border-white/70 hover:bg-white/10 px-4 py-2 text-white transition-colors"
            >
              <span className="text-[12px] font-bold tracking-[0.18em] uppercase">
                Cuepilot Login
              </span>
              <LogInIcon size={16} />
            </a>

            {/* Secondary logo — after the menu button */}
            <Image
              src="/microsoft_logo.png"
              alt="Microsoft Showcase School"
              width={150}
              height={150}
              priority
              className="object-contain brightness-0 invert shrink-0 h-9 min-[380px]:h-12 md:h-14 w-auto ml-1 sm:ml-2 md:ml-3"
            />
          </div>
        </div>
      </motion.nav>

      {/* ══════════════════════════════════════════════════
          SEARCH OVERLAY — full-page dark overlay
          ══════════════════════════════════════════════════ */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[90] flex items-center justify-center"
            style={{ backgroundColor: "rgba(0,0,0,0.75)" }}
          >
            <div className="absolute inset-0" onClick={() => setSearchOpen(false)} />
            {/* Stacks under 640px: side by side, the Search button left the
                input about 120px wide on a 320px screen. */}
            <form onSubmit={handleSearch} className="relative z-10 flex flex-col sm:flex-row sm:items-end gap-4 w-full max-w-2xl px-5 sm:px-6">
              <div className="flex-1 min-w-0">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Keyword"
                  autoFocus
                  className="w-full bg-transparent text-white text-[20px] sm:text-[25px] font-light placeholder-white/40 pb-3 outline-none"
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.8)" }}
                />
              </div>
              <button
                type="submit"
                className="bg-maroon text-white text-[13px] font-bold tracking-[0.2em] uppercase px-8 py-4 hover:bg-maroon-dark transition-colors shrink-0"
              >
                Search
              </button>
            </form>
            <button
              onClick={() => setSearchOpen(false)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 flex items-center justify-center text-white/70 hover:text-white transition-colors"
              aria-label="Close search"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══════════════════════════════════════════════════════════════
          MENU DRAWER — Brentwood style
          Desktop: two-panel split (image left + maroon right)
          Mobile: full-screen maroon accordion
          ══════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop — only visible on mobile */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[70] bg-black/40 lg:hidden"
              onClick={closeMenu}
            />

            {/* ─── DESKTOP MENU (lg+) — drops below the header, QE-style ─── */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
              className="hidden lg:block fixed left-0 right-0 bottom-0 top-[88px] z-40 overflow-y-auto bg-maroon"
            >
              {/* Background image + gray wash */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/menu-bg.jpg"
                alt=""
                className="absolute inset-0 w-full h-full object-cover grayscale"
              />
              <div
                className="absolute inset-0"
                style={{ background: "rgba(45, 45, 45, 0.55)" }}
              />

              {/* Menu content — natural flow, scrolls if taller than the panel */}
              <div className="relative z-10 max-w-[1560px] mx-auto px-6 md:px-10 xl:px-12 py-7">
                {/* Sections */}
                <div className="grid grid-cols-3 xl:grid-cols-6 gap-x-8 gap-y-6 items-start">
                  {allSections.map((section) => (
                    <MenuColumn key={section.title} section={section} onClose={closeMenu} />
                  ))}
                </div>

                {/* Search — right, after the sections */}
                <form onSubmit={handleSearch} className="mt-8 flex items-center gap-3 w-full max-w-sm ml-auto">
                  <span className="text-[11px] font-extrabold tracking-[0.18em] uppercase text-white/80 shrink-0">
                    Search
                  </span>
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Keyword"
                      className="w-full bg-transparent text-white text-base placeholder-white/30 pb-2 pr-9 outline-none"
                      style={{ borderBottom: "1px solid rgba(255,255,255,0.4)" }}
                    />
                    <button type="submit" className="absolute right-0 bottom-0 grid place-items-center w-11 h-11 text-white/50 hover:text-white transition-colors" aria-label="Search">
                      <SearchIcon size={18} />
                    </button>
                  </div>
                </form>

                {/* Bottom — career / social / register */}
                <div className="mt-10 pt-8 flex flex-col xl:flex-row xl:items-end xl:justify-end gap-8 border-t border-white/15">
                  {/* Career + social + register */}
                  <div className="flex items-center gap-5 shrink-0">
                    <a
                      href="https://khaitanworld.com/career/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-extrabold tracking-[0.18em] uppercase text-white/80 hover:text-white transition-colors"
                    >
                      Career Opportunities
                    </a>
                    <div className="flex items-center gap-3">
                      {socialIcons.map(({ Icon, href, label }) => (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-white/60 hover:text-white hover:border-white transition-all duration-300"
                          aria-label={label}
                        >
                          <Icon />
                        </a>
                      ))}
                    </div>
                    <a
                      href={REGISTRATION_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeMenu}
                      className="inline-block bg-taupe border-2 border-taupe text-white text-center text-[12px] font-bold tracking-[0.2em] uppercase px-8 py-2.5 hover:bg-transparent hover:border-taupe transition-colors"
                    >
                      Apply Now
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* ─── MOBILE MENU (<lg) — Full-screen accordion ─── */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: "easeOut" as const }}
              /* `overscroll-contain` stops a flick at the end of the menu from
                 chaining through to the page underneath, which on iOS scrolled
                 the body behind the open drawer. */
              className="fixed inset-0 z-[80] bg-[#2d2d2d] text-white overflow-y-auto overscroll-contain lg:hidden"
              /* Portrait photo behind the menu, same idea as the desktop
                 panel's menu-bg. Painted as the drawer's own background rather
                 than a layer inside it so the default `background-attachment:
                 scroll` keeps it pinned to the drawer while the links scroll.
                 The gradient is the legibility wash — the photo's white
                 costumes would otherwise swallow the white text. */
              style={{
                backgroundImage:
                  "linear-gradient(rgba(45,45,45,0.72), rgba(45,45,45,0.78)), url(/assets/menu-bg-mobile.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
            >
              {/* Header — logo + close. Matches the real header height so the
                  drawer's logo sits exactly where the page's logo was. */}
              <div className="px-4 sm:px-5 flex items-center justify-between h-[var(--header-h)]">
                <Link href="/" onClick={closeMenu}>
                  <Image
                    src="/kw_logo.png"
                    alt={`${SCHOOL_NAME} logo`}
                    width={160}
                    height={55}
                    className="h-8 sm:h-10 w-auto object-contain brightness-0 invert"
                  />
                </Link>
                <button
                  onClick={closeMenu}
                  className="w-11 h-11 shrink-0 border border-white/30 flex items-center justify-center hover:bg-white/10 transition-colors"
                  aria-label="Close menu"
                >
                  <span className="text-white text-sm font-light">✕</span>
                </button>
              </div>

              {/* Accordion sections */}
              <div className="px-4 sm:px-5">
                {allSections.map((section) => {
                  const isExpanded = expandedSection === section.title;
                  return (
                    <div
                      key={section.title}
                      className="border-b border-white/20"
                      onClickCapture={exploreOriginHandler(section.exploreId)}
                    >
                      <button
                        onClick={() => toggleSection(section.title)}
                        className="w-full flex items-center justify-between py-4 text-left group"
                      >
                        <span className="text-[15px] font-semibold tracking-[0.08em] uppercase text-white group-hover:text-white/80 transition-colors">
                          {section.title}
                        </span>
                        <span className="text-white/50">
                          {isExpanded ? <ChevronDownIcon /> : <ChevronRightIcon />}
                        </span>
                      </button>
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25, ease: "easeOut" as const }}
                            className="overflow-hidden"
                          >
                            <div className="pb-4 pl-5">
                              {section.groups
                                ? section.groups.map((group) => {
                                    const isGroupOpen = expandedGroup === group.heading;
                                    return (
                                      <div key={group.heading}>
                                        <button
                                          onClick={() =>
                                            setExpandedGroup(isGroupOpen ? null : group.heading)
                                          }
                                          aria-expanded={isGroupOpen}
                                          className="w-full flex items-center justify-between py-3 text-left"
                                        >
                                          <span className="text-[15px] font-normal text-white/70">
                                            {group.heading}
                                          </span>
                                          <span
                                            className={`text-white/40 transition-transform duration-200 ${
                                              isGroupOpen ? "rotate-90" : ""
                                            }`}
                                          >
                                            <ChevronRightSmall />
                                          </span>
                                        </button>
                                        <AnimatePresence>
                                          {isGroupOpen && (
                                            <motion.div
                                              initial={{ opacity: 0, height: 0 }}
                                              animate={{ opacity: 1, height: "auto" }}
                                              exit={{ opacity: 0, height: 0 }}
                                              transition={{ duration: 0.2, ease: "easeOut" as const }}
                                              className="overflow-hidden"
                                            >
                                              {group.links.map((link) => {
                                                if (!link.children) {
                                                  if (link.pending) {
                                                    return (
                                                      <span
                                                        key={link.label}
                                                        className="block py-3 text-white/40 text-[15px] font-normal"
                                                      >
                                                        {link.label}
                                                      </span>
                                                    );
                                                  }
                                                  return (
                                                    <Link
                                                      key={link.label}
                                                      href={link.href}
                                                      onClick={closeMenu}
                                                      className="block py-3 pl-3 text-white/70 hover:text-white text-[15px] font-normal transition-colors"
                                                    >
                                                      {link.label}
                                                    </Link>
                                                  );
                                                }
                                                const isSubOpen =
                                                  expandedSubLink === link.label;
                                                return (
                                                  <div key={link.label} className="pl-3">
                                                    <button
                                                      onClick={() =>
                                                        setExpandedSubLink(
                                                          isSubOpen ? null : link.label
                                                        )
                                                      }
                                                      aria-expanded={isSubOpen}
                                                      className="w-full flex items-center justify-between py-3 text-left"
                                                    >
                                                      <span className="text-[15px] font-normal text-white/70">
                                                        {link.label}
                                                      </span>
                                                      <span
                                                        className={`text-white/40 transition-transform duration-200 ${
                                                          isSubOpen ? "rotate-90" : ""
                                                        }`}
                                                      >
                                                        <ChevronRightSmall />
                                                      </span>
                                                    </button>
                                                    <AnimatePresence>
                                                      {isSubOpen && (
                                                        <motion.div
                                                          initial={{ opacity: 0, height: 0 }}
                                                          animate={{ opacity: 1, height: "auto" }}
                                                          exit={{ opacity: 0, height: 0 }}
                                                          transition={{ duration: 0.2, ease: "easeOut" as const }}
                                                          className="overflow-hidden"
                                                        >
                                                          {link.children.map((child) => (
                                                            <Link
                                                              key={child.label}
                                                              href={child.href}
                                                              onClick={closeMenu}
                                                              className="block py-3 pl-3 text-white/70 hover:text-white text-[15px] font-normal transition-colors"
                                                            >
                                                              {child.label}
                                                            </Link>
                                                          ))}
                                                        </motion.div>
                                                      )}
                                                    </AnimatePresence>
                                                  </div>
                                                );
                                              })}
                                            </motion.div>
                                          )}
                                        </AnimatePresence>
                                      </div>
                                    );
                                  })
                                : (section.links ?? []).map((link) => {
                                    if (!link.children) {
                                      if (link.pending) {
                                        return (
                                          <span
                                            key={link.label}
                                            className="block py-3 text-white/40 text-[15px] font-normal"
                                          >
                                            {link.label}
                                          </span>
                                        );
                                      }
                                      return (
                                        <Link
                                          key={link.label}
                                          href={link.href}
                                          onClick={closeMenu}
                                          className="block py-3 text-white/70 hover:text-white text-[15px] font-normal transition-colors"
                                        >
                                          {link.label}
                                        </Link>
                                      );
                                    }
                                    const isLinkOpen = expandedGroup === link.label;
                                    return (
                                      <div key={link.label}>
                                        <button
                                          onClick={() =>
                                            setExpandedGroup(
                                              isLinkOpen ? null : link.label
                                            )
                                          }
                                          aria-expanded={isLinkOpen}
                                          className="w-full flex items-center justify-between py-3 text-left"
                                        >
                                          <span className="text-[15px] font-normal text-white/70">
                                            {link.label}
                                          </span>
                                          <span
                                            className={`text-white/40 transition-transform duration-200 ${
                                              isLinkOpen ? "rotate-90" : ""
                                            }`}
                                          >
                                            <ChevronRightSmall />
                                          </span>
                                        </button>
                                        <AnimatePresence>
                                          {isLinkOpen && (
                                            <motion.div
                                              initial={{ opacity: 0, height: 0 }}
                                              animate={{ opacity: 1, height: "auto" }}
                                              exit={{ opacity: 0, height: 0 }}
                                              transition={{ duration: 0.2, ease: "easeOut" as const }}
                                              className="overflow-hidden"
                                            >
                                              {link.children.map((child) => (
                                                <Link
                                                  key={child.label}
                                                  href={child.href}
                                                  onClick={closeMenu}
                                                  className="block py-3 pl-3 text-white/70 hover:text-white text-[15px] font-normal transition-colors"
                                                >
                                                  {child.label}
                                                </Link>
                                              ))}
                                            </motion.div>
                                          )}
                                        </AnimatePresence>
                                      </div>
                                    );
                                  })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Bottom — social + CTA. The extra bottom padding keeps the
                  Apply button clear of the iPhone home indicator. */}
              <div className="px-4 sm:px-5 pt-10 pb-[calc(2rem+env(safe-area-inset-bottom))]">
                {/* Wraps rather than overflowing: five 44px targets plus the
                    label do not fit on one 320px line. */}
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-6">
                  <span className="text-[12px] font-bold tracking-[0.15em] uppercase text-white/70 mr-1 basis-full sm:basis-auto">Follow Us</span>
                  {socialIcons.map(({ Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-11 h-11 shrink-0 rounded-full border border-white/30 flex items-center justify-center text-white/60 hover:text-white hover:border-white transition-all duration-300"
                      aria-label={label}
                    >
                      <Icon />
                    </a>
                  ))}
                </div>
                <a
                  href={REGISTRATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="block w-full bg-taupe text-white text-center text-[13px] font-bold tracking-[0.2em] uppercase py-4 hover:bg-taupe-dark transition-colors"
                >
                  Apply Now
                </a>
                <a
                  href={ERP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="flex items-center justify-center gap-2 w-full mt-3 border border-white/40 text-white text-center text-[13px] font-bold tracking-[0.2em] uppercase py-4 hover:bg-white/10 transition-colors"
                >
                  <LogInIcon size={16} />
                  Cuepilot Login
                </a>
                <div className="flex flex-wrap gap-x-6 mt-3 text-sm text-white/40">
                  <a href={`tel:${SCHOOL_PHONE[0]}`} className="inline-flex items-center min-h-11 hover:text-white transition-colors">{SCHOOL_PHONE[0]}</a>
                  <a href={`mailto:${SCHOOL_EMAIL}`} className="inline-flex items-center min-h-11 hover:text-white transition-colors">{SCHOOL_EMAIL}</a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
