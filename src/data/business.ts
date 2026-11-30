import type { BusinessConfig } from "@/types/business";

/**
 * CENTRALIZED BUSINESS CONFIGURATION — PARAS ENTERPRISES
 * -----------------------------------------------------------------------------
 * IDENTITY & VERIFICATION POLICY:
 * - Only the business name ("PARAS ENTERPRISES"), category ("Building Materials
 *   Supplier"), and provisional city reference ("Indore, Madhya Pradesh") are
 *   assumed for this client preview.
 * - Several similarly named listings exist in Indore (including a candidate
 *   building-material listing in Tulsi Nagar / Nipania, a separate industrial
 *   clay/chemicals business "Shri Paras Enterprises" in Old Palasia, and a
 *   directory entry in Alok Nagar, Kanadia Road).
 * - Until the owner confirms the exact profile, keep `verifiedBusinessDetails`
 *   false, `identityVerificationStatus` as "pending_owner_confirmation",
 *   `previewMode` true, and unverified contact fields null.
 * - See VERIFICATION.md and README.md for the internal launch checklist.
 */

const rawWhatsappEnv = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ?? "";

export const businessConfig: BusinessConfig = {
  businessName: "PARAS ENTERPRISES",
  shortName: "PARAS",
  positioning: "Complete Building Material Solutions",
  tagline: "Your Construction Material Partner – From Foundation to Finishing.",
  secondaryTagline: "Everything You Need to Build. All Under One Roof.",
  description:
    "Explore a comprehensive range of construction material categories designed to simplify product discovery and quotation requests for residential, commercial and infrastructure projects.",
  city: "Indore",
  state: "Madhya Pradesh",
  country: "India",

  // Unverified fields intentionally remain null until confirmed by the owner
  fullAddress: null,
  phone: null,
  email: null,
  whatsappNumber: rawWhatsappEnv.length > 0 ? rawWhatsappEnv : null,
  googleMapsUrl: null,
  businessHours: null,
  socialLinks: [],

  verifiedBusinessDetails: false,
  identityVerificationStatus: "pending_owner_confirmation",
  previewMode: true,

  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    "https://paras-enterprises-preview.vercel.app",
  previewNotice:
    "Illustrative Preview · Sample product categories and provisional Indore location reference. Business details awaiting owner confirmation."
};
