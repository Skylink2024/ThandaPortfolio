import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
      },
      {
        protocol: "https",
        hostname: "s.wordpress.com",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/work", destination: "/services", permanent: true },
      { source: "/work/:slug*", destination: "/services", permanent: true },
    ];
  },
};

export default nextConfig;
