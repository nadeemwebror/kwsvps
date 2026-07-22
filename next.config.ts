import type { NextConfig } from "next";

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
    // Blog has been merged into News — keep old links working.
    return [
      { source: "/blog", destination: "/news", permanent: true },
      { source: "/blog/:slug", destination: "/news/:slug", permanent: true },
      // News now surfaces as "PR News" under Life@KWS.
      { source: "/pr-news", destination: "/news", permanent: false },
      { source: "/pr-news/:slug", destination: "/news/:slug", permanent: false },
      // Fee structure moved under Admissions.
      {
        source: "/fee-structure",
        destination: "/admissions/fee-structure",
        permanent: true,
      },
      // Purpose, Values and Commitment are now one "Our Guiding Principles" page.
      {
        source: "/about/our-purpose",
        destination: "/about/guiding-principles",
        permanent: true,
      },
      {
        source: "/about/our-values",
        destination: "/about/guiding-principles",
        permanent: true,
      },
      {
        source: "/about/our-commitment",
        destination: "/about/guiding-principles",
        permanent: true,
      },
      // "Our Mentors" is now part of "Our Community".
      {
        source: "/about/leadership",
        destination: "/about/our-community",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
