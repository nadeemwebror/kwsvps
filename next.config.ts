import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
      // Fee structure moved under Admissions.
      {
        source: "/fee-structure",
        destination: "/admissions/fee-structure",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
