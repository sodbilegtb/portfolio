import type { MetadataRoute } from "next";
import { profile } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${profile.siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${profile.siteUrl}/de/`, changeFrequency: "monthly", priority: 1 },
  ];
}
