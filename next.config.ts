import type { NextConfig } from "next";
import { LEGACY_REDIRECTS } from "./src/lib/legacy-redirects";

const nextConfig: NextConfig = {
  // Local-only fresh build dir — .next has root-owned files (needs `sudo rm -rf .next`
  // to reclaim). Vercel must use the default ".next" or deploys fail on routes-manifest.
  ...(process.env.VERCEL ? {} : { distDir: ".next-verify" }),
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "khaitanworld.com",
        pathname: "/wp-content/uploads/**",
      },
      {
        // Azure Blob Storage (CMS media uploads)
        protocol: "https",
        hostname: "*.blob.core.windows.net",
      },
    ],
  },
  async redirects() {
    return [
      // Blog has been merged into News — keep old links working.
      { source: "/blog", destination: "/news", permanent: true },
      { source: "/blog/:slug", destination: "/news/:slug", permanent: true },
      // Spotlight has been folded into Achievements.
      { source: "/spotlight", destination: "/achievements", permanent: false },
      // News now surfaces as "PR News" under Life@KWS.
      { source: "/pr-news", destination: "/news", permanent: false },
      { source: "/pr-news/:slug", destination: "/news/:slug", permanent: false },
      // Fee structure moved under Admissions.
      {
        source: "/fee-structure",
        destination: "/admissions/fee-structure",
        permanent: true,
      },
      // Everything carried over from the old WordPress site. Previously three
      // rules here pointed at /about/our-purpose and siblings — paths that
      // never existed on WordPress, so they never once matched. The real
      // sources (/our-purpose, /our-commitment) are in LEGACY_REDIRECTS.
      ...LEGACY_REDIRECTS,
    ];
  },
};

export default nextConfig;
