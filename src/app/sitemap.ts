import type { MetadataRoute } from "next";
import { SITE_METADATA } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_METADATA.siteUrl,
      lastModified: "2026-12-06T00:00:00Z",
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
