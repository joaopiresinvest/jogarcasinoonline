import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Railway supports SSR natively - no need for static export
  // Trailing slash for better SEO consistency
  trailingSlash: true,

  // Image optimization
  images: {
    unoptimized: true,
  },

  // Security headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "origin-when-cross-origin" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
        ],
      },
    ];
  },
};

export default nextConfig;
