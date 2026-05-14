"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, EXTRA_NAV_LINKS, SCHOOL_NAME, SCHOOL_PHONE } from "@/lib/constants";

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
          background: "linear-gradient(90deg, #C92429 0%, #1B2A4A 50%, #C92429 100%)",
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

            {/* Right side: hamburger menu only — like Brentwood Academy */}
            <div className="flex items-center" ref={menuRef}>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex flex-col items-center gap-1 p-2 text-charcoal hover:text-maroon transition-colors"
                aria-label="Menu"
              >
                {isOpen ? (
                  <X size={28} />
                ) : (
                  <>
                    <Menu size={28} />
                    <span className="text-[10px] font-bold tracking-widest uppercase">Menu</span>
                  </>
                )}
              </button>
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
