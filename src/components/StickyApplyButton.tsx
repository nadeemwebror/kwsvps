"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

export default function StickyApplyButton() {
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 80);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <div
      className={`fixed right-6 md:right-12 z-[60] transition-all duration-500 ${
        scrolled ? "top-3" : "top-8 md:top-10"
      }`}
    >
      <Link
        href="/admissions#enquiry"
        className="bg-maroon text-white text-xs font-bold tracking-widest uppercase px-6 py-3 shadow-lg hover:bg-maroon-dark hover:shadow-xl transition-all duration-300 animate-register-glow"
      >
        Register Now
      </Link>
    </div>
  );
}
