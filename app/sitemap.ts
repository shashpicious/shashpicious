import type { MetadataRoute } from "next";
import content from "@/content.json";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: content.meta.url,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
