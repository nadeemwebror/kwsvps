"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { aboutSidebarLinks } from "@/lib/about-nav";
import { REGISTRATION_URL } from "@/lib/constants";

export default function AboutSidebar() {
  const pathname = usePathname();
  const [playing, setPlaying] = useState(false);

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
      <a
        href={REGISTRATION_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 block text-center bg-maroon text-white text-sm font-bold tracking-widest uppercase px-6 py-3.5 rounded hover:bg-maroon-light transition-colors"
      >
        Register Now
      </a>

      {/* Campus Tour Video */}
      <div className="mt-6">
        <p className="text-white/80 text-xs font-bold tracking-widest uppercase mb-3">
          Campus Tour
        </p>
        <div
          className="relative aspect-video rounded-xl overflow-hidden cursor-pointer group"
          onClick={() => setPlaying(true)}
        >
          {playing ? (
            <iframe
              src="https://www.youtube.com/embed/5IrjLq04KFM?autoplay=1"
              title="Khaitan World School Campus Tour"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/hqdefault.jpg"
                alt="Campus Tour Video"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-white/90 group-hover:bg-white flex items-center justify-center transition-colors shadow-lg">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="w-7 h-7 text-maroon ml-1"
                  >
                    <path
                      d="M8 5.14v14.72a1 1 0 001.5.86l11.14-7.36a1 1 0 000-1.72L9.5 4.28A1 1 0 008 5.14z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
