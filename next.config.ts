import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
  async redirects() {
    return [{ source: "/strategies", destination: "/verticals", permanent: true }];
  },
};

export default nextConfig;
