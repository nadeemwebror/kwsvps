"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS, EXTRA_NAV_LINKS, SCHOOL_NAME, SCHOOL_PHONE, SOCIAL_LINKS } from "@/lib/constants";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen]);

  return (
    <>
      {/* Top accent bar — thin gradient line like KPS */}
      <div
        className="w-full h-1"
        style={{
          background: "linear-gradient(90deg, #8B1A1A 0%, #1B2A4A 50%, #8B1A1A 100%)",
        }}
      />

      {/* Main navbar — NOT sticky, scrolls away like KPS */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="relative z-50 bg-white"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center shrink-0">
              <Image
                src="/newlogo.gif"
                alt={`${SCHOOL_NAME} logo`}
                width={160}
                height={64}
                unoptimized
                priority
                className="h-16 w-auto object-contain"
              />
            </Link>

            {/* Desktop main links — clean, like KPS */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-charcoal hover:text-maroon transition-colors rounded-lg hover:bg-maroon/5"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right side: hamburger + social icons */}
            <div className="flex items-center gap-4" ref={menuRef}>
              {/* Hamburger menu (both desktop & mobile) */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-charcoal"
                aria-label="Menu"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>

              {/* Social icons — desktop only */}
              <div className="hidden lg:flex items-center gap-3">
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-warm-gray hover:text-maroon transition-colors"
                  aria-label="Instagram"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </a>
                <a
                  href={SOCIAL_LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-warm-gray hover:text-maroon transition-colors"
                  aria-label="YouTube"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-warm-gray hover:text-maroon transition-colors"
                  aria-label="Facebook"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-warm-gray hover:text-maroon transition-colors"
                  aria-label="LinkedIn"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>

              {/* Enquiry badge — desktop only, like KPS has their showcase school badge */}
              <Link
                href="/admissions#enquiry"
                className="hidden lg:flex items-center gap-2 border-2 border-maroon text-maroon rounded-full px-4 py-2 text-xs font-bold hover:bg-maroon hover:text-white transition-colors"
              >
                <Phone size={14} />
                Enquiry Form
              </Link>
            </div>
          </div>
        </div>

        {/* Expanded menu — slides down like KPS hamburger */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="overflow-hidden bg-white border-t border-gray-100 shadow-lg"
            >
              <div className="max-w-7xl mx-auto px-6 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Column 1 — Main pages (show on mobile too) */}
                  <div>
                    <h3 className="font-serif italic text-maroon text-lg font-bold mb-4">
                      Explore
                    </h3>
                    <div className="space-y-2">
                      {/* On mobile, show main nav links here too */}
                      <Link
                        href="/"
                        onClick={() => setIsOpen(false)}
                        className="block py-2 text-charcoal hover:text-maroon transition-colors font-medium"
                      >
                        Home
                      </Link>
                      {NAV_LINKS.map((link) => (
                        <Link
                          key={link.label}
                          href={link.href}
                          onClick={() => setIsOpen(false)}
                          className="block py-2 text-charcoal hover:text-maroon transition-colors font-medium"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Column 2 — Quick links */}
                  <div>
                    <h3 className="font-serif italic text-maroon text-lg font-bold mb-4">
                      Quick Links
                    </h3>
                    <div className="space-y-2">
                      {EXTRA_NAV_LINKS.slice(0, 6).map((link) => (
                        <Link
                          key={link.label}
                          href={link.href}
                          onClick={() => setIsOpen(false)}
                          className="block py-2 text-warm-gray hover:text-maroon transition-colors text-sm"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Column 3 — More links + contact */}
                  <div>
                    <h3 className="font-serif italic text-maroon text-lg font-bold mb-4">
                      Connect
                    </h3>
                    <div className="space-y-2">
                      {EXTRA_NAV_LINKS.slice(6).map((link) => (
                        <Link
                          key={link.label}
                          href={link.href}
                          onClick={() => setIsOpen(false)}
                          className="block py-2 text-warm-gray hover:text-maroon transition-colors text-sm"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                    <div className="mt-6 pt-6 border-t border-gray-100">
                      <p className="text-sm text-warm-gray mb-1">Call Admissions</p>
                      <p className="font-semibold text-charcoal">{SCHOOL_PHONE[0]}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
