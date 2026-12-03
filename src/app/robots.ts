import type { MetadataRoute } from "next";
import { socials } from "@/data/socials";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${socials.siteUrl}/sitemap.xml`,
  };
}
