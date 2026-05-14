"use client";

import Link from "next/link";

export default function StickyApplyButton() {
  return (
    <div className="fixed top-4 right-4 z-[60] flex gap-0 shadow-lg rounded overflow-hidden">
      <Link
        href="/admissions#enquiry"
        className="bg-maroon text-white text-xs font-bold tracking-widest uppercase px-5 py-3 hover:bg-maroon-dark transition-colors"
      >
        Apply Now
      </Link>
      <Link
        href="/admissions#enquiry"
        className="bg-navy text-white text-xs font-bold tracking-widest uppercase px-5 py-3 hover:bg-navy-light transition-colors"
      >
        Register Now
      </Link>
    </div>
  );
}
