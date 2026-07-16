"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarLink {
  label: string;
  href: string;
}

interface SidebarNavProps {
  title: string;
  links: SidebarLink[];
  ctaLabel?: string;
  ctaHref?: string;
}

export default function SidebarNav({ title, links, ctaLabel, ctaHref }: SidebarNavProps) {
  const [activeHash, setActiveHash] = useState("");
  const pathname = usePathname();
  // A link is active when its hash section is in view (same-page nav) or when
  // it points at the page currently being viewed (cross-page nav).
  const isActive = (href: string) => activeHash === href || pathname === href;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    links.forEach((link) => {
      const id = link.href.replace("#", "");
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [links]);

  return (
    <div className="bg-maroon rounded-2xl p-8 text-white sticky top-28">
      <h3 className="font-serif text-2xl md:text-3xl font-bold mb-8">
        {title}
      </h3>
      <ul>
        {links.map((link, i) => (
          <li key={link.href}>
            <a
              href={link.href}
              className={`block py-3 text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? "text-white"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {isActive(link.href) && <span className="mr-2">&#9656;</span>}
              {link.label}
            </a>
            {i < links.length - 1 && (
              <div className="border-b border-white/20" />
            )}
          </li>
        ))}
      </ul>
      {ctaLabel && ctaHref && (
        ctaHref.startsWith("http") ? (
          <a
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 block text-center bg-taupe text-white text-sm font-bold tracking-widest uppercase px-6 py-3.5 rounded hover:bg-taupe-dark transition-colors"
          >
            {ctaLabel}
          </a>
        ) : (
          <Link
            href={ctaHref}
            className="mt-8 block text-center bg-taupe text-white text-sm font-bold tracking-widest uppercase px-6 py-3.5 rounded hover:bg-taupe-dark transition-colors"
          >
            {ctaLabel}
          </Link>
        )
      )}
    </div>
  );
}
