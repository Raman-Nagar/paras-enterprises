import type { MetadataRoute } from "next";
import { businessConfig } from "@/data/business";
import { materialCategories } from "@/data/categories";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = businessConfig.siteUrl.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/products`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 }
  ];

  const categoryRoutes: MetadataRoute.Sitemap = materialCategories.map((cat) => ({
    url: `${baseUrl}/products/${cat.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85
  }));

  return [...staticRoutes, ...categoryRoutes];
}
