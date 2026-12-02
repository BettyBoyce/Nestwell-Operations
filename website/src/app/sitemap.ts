import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { spaces } from "@/content/spaces";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/insurance-housing", "/relocating-to-salem", "/healthcare-professionals", "/spaces", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : p === "/insurance-housing" ? 0.9 : 0.7 })),
    ...spaces.filter((s) => !s.sample).map((s) => ({ url: `${site.url}/spaces/${s.slug}`, changeFrequency: "weekly" as const, priority: 0.6 })),
  ];
}
