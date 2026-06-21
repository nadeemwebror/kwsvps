"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { SCHOOL_NAME, SCHOOL_PHONE, SCHOOL_EMAIL, SOCIAL_LINKS, REGISTRATION_URL } from "@/lib/constants";

/* ═══════════════════════════════════════════════════════
   MENU DATA — Brentwood-style columns
   Left panel: first 3 sections (over background image)
   Right panel: last 2 sections (maroon bg)
   ═══════════════════════════════════════════════════════ */
const leftSections = [
  {
    title: "BODY",
    links: [
      { label: "Sports", href: "/academics#sports" },
    ],
  },
  {
    title: "MIND",
    links: [
      { label: "Wings of Learning", href: "/academics#wings-of-learning" },
      { label: "Performing Arts", href: "/academics#performing-arts" },
      { label: "Visual Arts", href: "/academics#visual-arts" },
      { label: "Digital Literacy & Innovation", href: "/academics#digital-literacy" },
    ],
  },
  {
    title: "SPIRIT",
    links: [
      { label: "SEWA", href: "/about/our-commitment" },
      { label: "Student Support", href: "/academics#special-education" },
    ],
  },
  {
    title: "ABOUT",
    links: [
      { label: "Who We Are", href: "/about/who-we-are" },
      { label: "Chairman's Message", href: "/about/chairman-message" },
      { label: "Directors' Message", href: "/about/directors-message" },
      { label: "Our Advisors", href: "/about/advisors" },
      { label: "Our Purpose", href: "/about/our-purpose" },
      { label: "Our Commitment", href: "/about/our-commitment" },
      { label: "Our Leadership", href: "/about/leadership" },
      { label: "Our Spaces", href: "/about/our-spaces" },
      { label: "Compliances", href: "/about/statutory-compliances" },
      { label: "News", href: "/news" },
    ],
  },
];

const rightSections = [
  {
    title: "ADMISSION",
    links: [
      { label: "Campus Tours", href: "/campus-tour" },
      { label: "Enquiry", href: "/admissions/enquiry" },
      { label: "Admissions Guidelines", href: "/admissions#guidelines" },
      { label: "Fee Structure", href: "/admissions#fees" },
      { label: "Application Process", href: "/admissions#process" },
      { label: "FAQs", href: "/about/faqs" },
    ],
  },
  {
    title: "EXPLORE",
    links: [
      { label: "Pre-Primary", href: "/academics#wings-of-learning", hasArrow: true },
      { label: "Primary", href: "/academics#wings-of-learning", hasArrow: true },
      { label: "Middle School", href: "/academics#wings-of-learning" },
      { label: "Senior School", href: "/academics#wings-of-learning" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

/* All sections combined for mobile accordion */
const allSections = [...leftSections, ...rightSections];

/* ── Featured card for bottom-left of menu ── */
const featuredCards = [
  {
    title: "Virtual Campus Tour",
    description: "Experience our world-class facilities from anywhere.",
    image: "/assets/openday7.jpg",
    href: "/gallery",
  },
  {
    title: "Admissions Open",
    description: "Begin your child's journey at KWS. Limited seats available.",
    image: "/assets/ParentWalk-in.jpg",
    href: "/admissions",
  },
  {
    title: "Academic Excellence",
    description: "Discover our holistic approach to education.",
    image: "/assets/acadamicup1.jpg",
    href: "/academics",
  },
];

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
  { Icon: XTwitterIcon, href: SOCIAL_LINKS.twitter, label: "X" },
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

/* ═══════════════════════════════════════════════════════
   MENU LINK ITEM — shared between desktop columns
   ═══════════════════════════════════════════════════════ */
function MenuLink({ label, href, hasArrow, onClose }: { label: string; href: string; hasArrow?: boolean; onClose: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClose}
      className="flex items-center justify-between py-[14px] border-b border-white/20 text-white text-[16px] font-normal transition-transform duration-200 hover:translate-x-1.5 group"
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
function MenuColumn({ title, links, onClose }: { title: string; links: { label: string; href: string; hasArrow?: boolean }[]; onClose: () => void }) {
  return (
    <div>
      <h3 className="text-[24px] md:text-[28px] font-extrabold tracking-[0.06em] uppercase text-white mb-5 font-heading">
        {title}
      </h3>
      <div>
        {links.map((link) => (
          <MenuLink key={link.label} {...link} onClose={onClose} />
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   NAVBAR COMPONENT
   ═══════════════════════════════════════════════════════ */
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [menuSearchQuery, setMenuSearchQuery] = useState("");
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 80);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    if (isOpen || searchOpen) {
      document.body.style.overflow = "hidden";
    } else {
      
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen, searchOpen]);

  /* Auto-rotate featured cards when menu is open */
  useEffect(() => {
    if (!isOpen) return;
    const id = setInterval(() => {
      setFeaturedIndex((i) => (i + 1) % featuredCards.length);
    }, 4000);
    return () => clearInterval(id);
  }, [isOpen]);

  const toggleSection = (title: string) => {
    setExpandedSection(expandedSection === title ? null : title);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim() || menuSearchQuery.trim();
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
          DESKTOP RIGHT SIDEBAR — solid maroon, search + hamburger + MENU
          ══════════════════════════════════════════════════ */}
      <div className="hidden lg:flex fixed top-0 right-0 h-full w-[52px] z-[60] flex-col items-center bg-maroon">
        {/* Search icon — top */}
        <button
          onClick={() => { setSearchOpen(!searchOpen); setIsOpen(false); }}
          className="w-full h-[52px] flex items-center justify-center text-white/80 hover:text-white transition-colors"
          aria-label="Search"
        >
          <SearchIcon size={18} />
        </button>

        <div className="flex-1" />

        {/* Hamburger + MENU */}
        <button
          onClick={() => { setIsOpen(true); setSearchOpen(false); }}
          className="flex flex-col items-center gap-2.5 text-white/90 hover:text-white transition-colors group py-4"
          aria-label="Open menu"
        >
          <div className="w-[22px] flex flex-col gap-[5px]">
            <span className="block h-[2px] w-full bg-current transition-all group-hover:w-[18px]" />
            <span className="block h-[2px] w-full bg-current" />
            <span className="block h-[2px] w-full bg-current transition-all group-hover:w-[18px]" />
          </div>
          <span className="text-[9px] font-bold tracking-[0.2em] uppercase">Menu</span>
        </button>

        <div className="flex-1" />
      </div>

      {/* ══════════════════════════════════════════════════
          TOP HEADER BAR
          ══════════════════════════════════════════════════ */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed left-0 right-0 lg:right-[52px] z-50 transition-all duration-500 ${
          scrolled ? "top-0 bg-maroon shadow-md" : "top-4 md:top-6"
        }`}
        style={{ height: scrolled ? 80 : 110 }}
      >
        <div className="h-full px-6 md:px-12 lg:px-20 flex items-center justify-between">
          {/* Left — Logos */}
          <div className="flex items-center gap-0">
            <Image
              src="/microsoft_logo.png"
              alt="Microsoft Showcase School"
              width={80}
              height={80}
              priority
              className={`object-contain brightness-0 invert transition-all duration-500 ${
                scrolled ? "h-10 md:h-12" : "h-14 md:h-16"
              }`}
            />
            <Link href="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="-ml-4">
              <Image
                src="/kw_logo.png"
                alt={`${SCHOOL_NAME} logo`}
                width={457}
                height={120}
                priority
                className={`object-contain transition-all duration-500 ${
                  scrolled ? "h-10 md:h-12" : "h-14 md:h-16"
                }`}
              />
            </Link>
          </div>
          {/* Right */}
          <div className="flex items-center gap-1 md:gap-3">
            {/* Latest News icon with pulse effect */}
            {/* <Link
              href="/news"
              className="relative w-10 h-10 flex items-center justify-center text-white hover:text-white/80 transition-colors group"
              aria-label="Latest News"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 22h16a2 2 0 002-2V4a2 2 0 00-2-2H8a2 2 0 00-2 2v16a2 2 0 01-2 2zm0 0a2 2 0 01-2-2v-9c0-1.1.9-2 2-2h2" />
                <line x1="10" y1="7" x2="18" y2="7" />
                <line x1="10" y1="11" x2="18" y2="11" />
                <line x1="10" y1="15" x2="14" y2="15" />
              </svg>
              <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-maroon opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-maroon" />
              </span>
            </Link> */}

            <a
              href={REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden md:inline-block text-white text-[13px] font-bold tracking-[0.15em] uppercase px-6 py-2.5 border-2 transition-all duration-300 ${
                scrolled
                  ? "bg-taupe border-taupe hover:bg-transparent hover:border-taupe"
                  : "bg-maroon border-maroon hover:bg-transparent hover:border-maroon"
              }`}
            >
              Register Now
            </a>

            {/* Mobile-only search + hamburger */}
            <button
              onClick={() => { setSearchOpen(!searchOpen); setIsOpen(false); }}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-white hover:text-white/70 transition-colors"
              aria-label="Search"
            >
              <SearchIcon size={20} />
            </button>
            <button
              onClick={() => { setIsOpen(true); setSearchOpen(false); }}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-white hover:text-white/70 transition-colors"
              aria-label="Open menu"
            >
              <div className="w-[25px] h-[18px] flex flex-col justify-between">
                <span className="block h-[2px] w-full bg-white" />
                <span className="block h-[2px] w-full bg-white" />
                <span className="block h-[2px] w-full bg-white" />
              </div>
            </button>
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
            <form onSubmit={handleSearch} className="relative z-10 flex items-end gap-4 w-full max-w-2xl px-6">
              <div className="flex-1">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Keyword"
                  autoFocus
                  className="w-full bg-transparent text-white text-[25px] font-light placeholder-white/40 pb-3 outline-none"
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.8)" }}
                />
              </div>
              <button
                type="submit"
                className="bg-maroon text-white text-[13px] font-bold tracking-[0.2em] uppercase px-8 py-3.5 hover:bg-maroon-dark transition-colors shrink-0"
              >
                Search
              </button>
            </form>
            <button
              onClick={() => setSearchOpen(false)}
              className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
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

            {/* ─── DESKTOP MENU (lg+) — Two-panel Brentwood layout, slides left-to-right ─── */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              className="hidden lg:block fixed inset-0 z-[80] overflow-y-auto"
            >
              {/* LEFT SIDEBAR STRIP — fixed, vertically centered */}
              <button
                onClick={closeMenu}
                className="fixed left-0 top-0 w-[52px] h-full z-[90] bg-maroon flex flex-col items-center justify-center cursor-pointer border-none outline-none"
                aria-label="Close menu"
              >
                <div className="flex flex-col items-center gap-2.5 text-white/90 hover:text-white transition-colors">
                  <div className="w-[22px] flex flex-col gap-[5px]">
                    <span className="block h-[2px] w-full bg-current" />
                    <span className="block h-[2px] w-full bg-current" />
                    <span className="block h-[2px] w-full bg-current" />
                  </div>
                  <span className="text-[9px] font-bold tracking-[0.2em] uppercase">Menu</span>
                </div>
              </button>

              <div className="flex min-h-full ml-[52px]">
              {/* LEFT PANEL */}
              <div className="relative w-[55%]">
                {/* Background image with dark overlay */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/student-_led-_conference1-1.jpg"
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-maroon/85" />

                {/* Content over image */}
                <div className="relative z-10 h-full flex flex-col">
                  {/* Logo */}
                  <div className="px-10 pt-12 pb-20">
                    <Link href="/" onClick={closeMenu}>
                      <Image
                        src="/kw_logo.png"
                        alt={`${SCHOOL_NAME} logo`}
                        width={200}
                        height={70}
                        className="h-12 w-auto object-contain brightness-0 invert"
                      />
                    </Link>
                  </div>

                  {/* 3 Menu columns */}
                  <div className="flex-1 px-10 pb-12">
                    <div className="grid grid-cols-4 gap-x-10 gap-y-8">
                      {leftSections.map((section) => (
                        <MenuColumn key={section.title} title={section.title} links={section.links} onClose={closeMenu} />
                      ))}
                    </div>
                  </div>

                  {/* Featured card slideshow — Brentwood style */}
                  <div className="px-10 pb-10">
                    <div className="max-w-lg">
                      {/* Card image */}
                      <div className="w-[65%] aspect-[4/3] overflow-hidden mb-6">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={featuredCards[featuredIndex].image}
                          alt={featuredCards[featuredIndex].title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Title */}
                      <h4 className="text-[24px] md:text-[28px] font-extrabold uppercase tracking-[0.06em] text-white mb-4 font-heading leading-tight">
                        {featuredCards[featuredIndex].title}
                      </h4>

                      {/* Description */}
                      <p className="text-white/60 text-[15px] leading-relaxed mb-6 max-w-md">
                        {featuredCards[featuredIndex].description}
                      </p>

                      {/* Dot indicators */}
                      <div className="flex gap-3">
                        {featuredCards.map((_, i) => (
                          <button
                            key={i}
                            onClick={() => setFeaturedIndex(i)}
                            className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                              i === featuredIndex
                                ? "bg-white border-white"
                                : "bg-transparent border-white/40 hover:border-white/70"
                            }`}
                            aria-label={`Show featured ${i + 1}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT PANEL — separated by subtle left border */}
              <div className="relative w-[45%] bg-maroon flex flex-col border-l border-white/10">
                {/* Close button */}
                <div className="flex justify-end px-10 pt-8">
                  <button
                    onClick={closeMenu}
                    className="w-9 h-9 border border-white/30 flex items-center justify-center hover:bg-white/10 transition-colors"
                    aria-label="Close menu"
                  >
                    <span className="text-white text-sm font-light">✕</span>
                  </button>
                </div>

                {/* 2 Menu columns + Follow Us — pt matches left panel logo+gap so titles align */}
                <div className="px-10 pt-[108px] pb-6">
                  <div className="grid grid-cols-2 gap-x-14 gap-y-8">
                    {rightSections.map((section) => (
                      <MenuColumn key={section.title} title={section.title} links={section.links} onClose={closeMenu} />
                    ))}
                  </div>

                  {/* Career Opportunities + social icons */}
                  <div className="flex items-center justify-end gap-3 mt-12">
                    <a
                      href="https://khaitanworld.com/career/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-extrabold tracking-[0.18em] uppercase text-white/80 hover:text-white transition-colors mr-1"
                    >
                      Career Opportunities
                    </a>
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

                  {/* Search bar — vertically aligned with Career Opportunities */}
                  <form onSubmit={handleSearch} className="flex items-center gap-4 mt-8 max-w-lg ml-auto">
                    <span className="text-[12px] font-extrabold tracking-[0.18em] uppercase text-white/80 shrink-0">
                      Search
                    </span>
                    <div className="flex-1 relative">
                      <input
                        type="text"
                        value={menuSearchQuery}
                        onChange={(e) => setMenuSearchQuery(e.target.value)}
                        placeholder="Keyword"
                        className="w-full bg-transparent text-white text-lg placeholder-white/30 pb-3 pr-10 outline-none"
                        style={{ borderBottom: "1px solid rgba(255,255,255,0.4)" }}
                      />
                      <button type="submit" className="absolute right-0 bottom-2.5 text-white/50 hover:text-white transition-colors">
                        <SearchIcon size={20} />
                      </button>
                    </div>
                  </form>

                  {/* Register Now CTA */}
                  <div className="flex justify-end mt-8">
                    <a
                      href={REGISTRATION_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeMenu}
                      className="inline-block bg-taupe border-2 border-taupe text-white text-center text-[12px] font-bold tracking-[0.2em] uppercase px-10 py-3 hover:bg-transparent hover:border-taupe transition-colors"
                    >
                      Register Now
                    </a>
                  </div>
                </div>
              </div>
              </div>{/* close flex min-h-full wrapper */}
            </motion.div>

            {/* ─── MOBILE MENU (<lg) — Full-screen accordion ─── */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: "easeOut" as const }}
              className="fixed inset-0 z-[80] bg-maroon text-white overflow-y-auto lg:hidden"
            >
              {/* Header — logo + close */}
              <div className="px-5 flex items-center justify-between" style={{ height: 85 }}>
                <Link href="/" onClick={closeMenu}>
                  <Image
                    src="/kw_logo.png"
                    alt={`${SCHOOL_NAME} logo`}
                    width={160}
                    height={55}
                    className="h-10 w-auto object-contain brightness-0 invert"
                  />
                </Link>
                <button
                  onClick={closeMenu}
                  className="w-10 h-10 border border-white/30 flex items-center justify-center hover:bg-white/10 transition-colors"
                  aria-label="Close menu"
                >
                  <span className="text-white text-sm font-light">✕</span>
                </button>
              </div>

              {/* Accordion sections */}
              <div className="px-5">
                {allSections.map((section) => {
                  const isExpanded = expandedSection === section.title;
                  return (
                    <div key={section.title} className="border-b border-white/20">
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
                              {section.links.map((link) => (
                                <Link
                                  key={link.label}
                                  href={link.href}
                                  onClick={closeMenu}
                                  className="block py-2 text-white/70 hover:text-white text-[15px] font-normal transition-colors"
                                >
                                  {link.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Featured card slideshow */}
              <div className="px-5 pt-10 pb-8">
                <div className="max-w-sm">
                  <div className="w-[80%] aspect-[4/3] overflow-hidden mb-5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={featuredCards[featuredIndex].image}
                      alt={featuredCards[featuredIndex].title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-[22px] font-bold mb-3 uppercase tracking-wide font-heading">
                    {featuredCards[featuredIndex].title}
                  </h3>
                  <p className="text-white/60 text-[14px] leading-relaxed mb-5">
                    {featuredCards[featuredIndex].description}
                  </p>
                  <div className="flex gap-2.5">
                    {featuredCards.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setFeaturedIndex(i)}
                        className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                          i === featuredIndex ? "bg-white border-white" : "bg-transparent border-white/40 hover:border-white/70"
                        }`}
                        aria-label={`Show featured ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom — social + CTA */}
              <div className="px-5 pb-8">
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-[12px] font-bold tracking-[0.15em] uppercase text-white/70 mr-1">Follow Us</span>
                  {socialIcons.map(({ Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white/60 hover:text-white hover:border-white transition-all duration-300"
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
                  Register Now
                </a>
                <div className="flex flex-wrap gap-6 mt-5 text-sm text-white/40">
                  <a href={`tel:${SCHOOL_PHONE[0]}`} className="hover:text-white transition-colors">{SCHOOL_PHONE[0]}</a>
                  <a href={`mailto:${SCHOOL_EMAIL}`} className="hover:text-white transition-colors">{SCHOOL_EMAIL}</a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
