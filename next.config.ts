import type { NextConfig } from "next";
import { primaryServices } from "./src/lib/services";

const nextConfig: NextConfig = {
  // Vercel-optimized settings
  reactStrictMode: true,

  // Image optimization
  images: {
    formats: ["image/avif", "image/webp"],
  },

  async redirects() {
    return primaryServices.flatMap(({ slug, legacySlugs = [] }) =>
      legacySlugs.map((legacySlug) => ({
        source: `/services/${legacySlug}`,
        destination: `/services/${slug}`,
        permanent: true,
      })),
    );
  },


  // Headers for security and performance
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
