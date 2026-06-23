import type { MetadataRoute } from "next";
import content from "@/content.json";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${content.meta.url}/sitemap.xml`,
  };
}
