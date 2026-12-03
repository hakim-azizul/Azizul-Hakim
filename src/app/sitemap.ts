import type { MetadataRoute } from "next";
import { socials } from "@/data/socials";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: socials.siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
