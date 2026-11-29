import type { Metadata } from "next";
import { businessConfig } from "@/data/business";

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = "/images/hero-construction.jpg"
}: PageSeoOptions): Metadata {
  const canonicalUrl = `${businessConfig.siteUrl.replace(/\/$/, "")}${path}`;
  const fullTitle = title.includes("Paras Enterprises")
    ? title
    : `${title} | ${businessConfig.businessName}`;

  return {
    title: fullTitle,
    description,
    keywords: [
      "Building Material Supplier in Indore",
      "Complete Building Material Solutions",
      "Construction Materials in Indore",
      "Building Materials for Construction",
      "Paras Enterprises",
      ...keywords
    ],
    alternates: {
      canonical: canonicalUrl
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: businessConfig.businessName,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: image,
          width: 1600,
          height: 900,
          alt: `${businessConfig.businessName} — ${businessConfig.positioning}`
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image]
    }
  };
}

/**
 * Only returns LocalBusiness JSON-LD when real address and contact details
 * have been independently verified and enabled in `src/data/business.ts`.
 * Never fabricates ratings, reviews, coordinates, or opening hours.
 */
export function getVerifiedLocalBusinessJsonLd(): Record<string, unknown> | null {
  if (
    !businessConfig.verifiedBusinessDetails ||
    !businessConfig.fullAddress ||
    !businessConfig.phone
  ) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: businessConfig.businessName,
    description: businessConfig.description,
    url: businessConfig.siteUrl,
    telephone: businessConfig.phone,
    ...(businessConfig.email ? { email: businessConfig.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: businessConfig.fullAddress,
      addressLocality: businessConfig.city,
      addressRegion: businessConfig.state,
      addressCountry: businessConfig.country
    },
    ...(businessConfig.googleMapsUrl ? { hasMap: businessConfig.googleMapsUrl } : {})
  };
}
