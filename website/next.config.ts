import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  eslint: { ignoreDuringBuilds: true },
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    // Keep review/preview copies on *.vercel.app out of search results.
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<sub>.*)\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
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
