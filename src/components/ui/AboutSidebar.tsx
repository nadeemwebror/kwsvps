"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { aboutSidebarLinks } from "@/lib/about-nav";

export default function AboutSidebar() {
  const pathname = usePathname();

  return (
    <div className="bg-maroon rounded-2xl p-8 text-white sticky top-28">
      <h3 className="font-serif text-2xl md:text-3xl font-bold mb-8">
        About
      </h3>
      <ul>
        {aboutSidebarLinks.map((link, i) => {
          const isActive = pathname === link.href;
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`block py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {isActive && <span className="mr-2">&#9656;</span>}
                {link.label}
              </Link>
              {i < aboutSidebarLinks.length - 1 && (
                <div className="border-b border-white/20" />
              )}
            </li>
          );
        })}
      </ul>
      <Link
        href="/admissions#enquiry"
        className="mt-8 block text-center bg-navy text-white text-sm font-bold tracking-widest uppercase px-6 py-3.5 rounded hover:bg-navy-light transition-colors"
      >
        Register Now
      </Link>
    </div>
  );
}
