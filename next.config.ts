import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  async redirects() {
    return [
      { source: "/planos", destination: "/packages", permanent: true },
      { source: "/plans", destination: "/packages", permanent: true },
      { source: "/pricing", destination: "/packages", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/faq", destination: "/about", permanent: false },
      { source: "/work", destination: "/#work", permanent: false },
      { source: "/work/:slug*", destination: "/services", permanent: true },
    ];
  },
};

export default nextConfig;
