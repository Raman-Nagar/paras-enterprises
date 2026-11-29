import type { MetadataRoute } from "next";
import { businessConfig } from "@/data/business";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = businessConfig.siteUrl.replace(/\/$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/"
      }
    ],
    sitemap: `${baseUrl}/sitemap.xml`
  };
}
