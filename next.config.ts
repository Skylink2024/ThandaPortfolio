import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/work', destination: '/', permanent: false },
      { source: '/work/:slug', destination: '/', permanent: false },
    ];
  },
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
};

export default nextConfig;
