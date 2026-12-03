import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  eslint: { ignoreDuringBuilds: true },
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    // Old GoHighLevel paths people (and Google) may still have.
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/properties", destination: "/spaces", permanent: true },
      { source: "/insurance", destination: "/insurance-housing", permanent: true },
    ];
  },
};

export default nextConfig;
