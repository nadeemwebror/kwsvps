"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { admissionsSidebarLinks } from "@/lib/admissions-nav";
import { REGISTRATION_URL } from "@/lib/constants";

export default function AdmissionsSidebar() {
  const pathname = usePathname();

  return (
    <div className="bg-maroon rounded-2xl p-8 text-white sticky top-28">
      <h3 className="font-serif text-2xl md:text-3xl font-bold mb-8">
        Admissions
      </h3>
      <ul>
        {admissionsSidebarLinks.map((link, i) => {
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
              {i < admissionsSidebarLinks.length - 1 && (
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
        className="mt-8 block text-center bg-white text-maroon text-sm font-bold tracking-widest uppercase px-6 py-3.5 rounded hover:bg-light-gray transition-colors"
      >
        Register Now
      </a>
    </div>
  );
}
