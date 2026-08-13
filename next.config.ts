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
      // Gallery now lives inside Awards. Left temporary like the other
      // consolidations above: a 308 is cached by browsers indefinitely, so
      // reversing this would strand anyone who had already followed it.
      { source: "/gallery", destination: "/awards", permanent: false },
      // Statutory documents were /docs/<slug> on WordPress. The slugs carried
      // over unchanged, so every old link lands on its own document page; a
      // slug we do not hold falls through to the index rather than a 404.
      {
        source: "/docs/:slug",
        destination: "/about/statutory-compliances/:slug",
        permanent: true,
      },
      { source: "/docs", destination: "/about/statutory-compliances", permanent: true },
      {
      source: "/board-result",
      destination: "/about/statutory-compliances/board-result",
      permanent: true,
      },
      // Everything WordPress served out of /wp-content — uploaded PDFs, images,
      // theme and plugin assets. None of it exists on this site, and the files
      // worth keeping have been copied into public/. A catch-all so none of it
      // 404s; nothing here references wp-content, so nothing legitimate is
      // caught by it.
      { source: "/wp-content/:path*", destination: "/", permanent: true },
      // /rank1 held loose files uploaded outside the media library — the food
      // menu among them. None of it came across.
      { source: "/rank1/:path*", destination: "/", permanent: true },
      // Well-being & Counselling is written up at /wellbeing, not under
      // /academics — this catches links made before it moved.
      {
        source: "/academics/special-education",
        destination: "/wellbeing",
        permanent: false,
      },
      // News now surfaces as "PR News" under Life@KWS.
      { source: "/pr-news", destination: "/news", permanent: false },
      { source: "/pr-news/:slug", destination: "/news/:slug", permanent: false },
      // Fee structure moved under Admissions.
      {
        source: "/fee-structure",
        destination: "/admissions/fee-structure",
        permanent: true,
      },  
      {
        source: "/board-result",
        destination: "/about/statutory-compliances/board-result",
         permanent: true,
      },
      {
        source: "/deo-certificate",
        destination: "/about/statutory-compliances/deo-certificate",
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
