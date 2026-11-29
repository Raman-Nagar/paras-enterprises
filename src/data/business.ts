import type { BusinessConfig } from "@/types/business";

/**
 * CENTRALIZED BUSINESS CONFIGURATION — PARAS ENTERPRISES
 * -----------------------------------------------------------------------------
 * IMPORTANT DATA VALIDATION RULES:
 * - Only the business name ("Paras Enterprises"), category ("Building Materials
 *   Supplier"), and provisional city association ("Indore, Madhya Pradesh")
 *   are assumed for this client preview.
 * - Do NOT populate phone, email, fullAddress, googleMapsUrl, businessHours,
 *   or socialLinks until verified directly with the business owner.
 * - Configure NEXT_PUBLIC_WHATSAPP_NUMBER (international digits only, no '+')
 *   in `.env.local` to activate live WhatsApp enquiry handoff.
 */

const rawWhatsappEnv = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ?? "";

export const businessConfig: BusinessConfig = {
  businessName: "PARAS ENTERPRISES",
  shortName: "PARAS",
  positioning: "Complete Building Material Solutions",
  tagline: "Everything You Need to Build. All Under One Roof.",
  secondaryTagline: "Your Construction Partner. From Foundation to Finish.",
  description:
    "Discover quality-focused building material solutions, reliable sourcing, and a convenient way to enquire about materials for your next construction project in Indore.",
  city: "Indore",
  state: "Madhya Pradesh",
  country: "India",

  // Unverified fields intentionally remain null until confirmed by the owner
  fullAddress: null,
  phone: null,
  whatsappNumber: rawWhatsappEnv.length > 0 ? rawWhatsappEnv : null,
  email: null,
  googleMapsUrl: null,
  businessHours: null,
  socialLinks: [],
  verifiedBusinessDetails: false,

  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://paras-enterprises-preview.vercel.app",
  previewNotice:
    "Preview concept for Paras Enterprises (Indore). Product range, brands, and contact details require owner verification prior to launch.",

  verificationChecklist: [
    {
      id: "legal-name",
      label: "Exact Legal & Display Business Name",
      field: "businessName",
      status: "pending",
      notes: "Confirm exact registered trading name and avoid confusion with similarly named firms in Indore."
    },
    {
      id: "address-maps",
      label: "Full Postal Address & Google Business Profile URL",
      field: "fullAddress / googleMapsUrl",
      status: "pending",
      notes: "Confirm exact street address, pincode, and verified Google Maps listing before enabling LocalBusiness schema."
    },
    {
      id: "contact-channels",
      label: "Official Phone, WhatsApp Number & Email",
      field: "phone / whatsappNumber / email",
      status: "pending",
      notes: "Set NEXT_PUBLIC_WHATSAPP_NUMBER in international format without '+' (e.g. 9198XXXXXXXX)."
    },
    {
      id: "hours",
      label: "Business Operating Hours",
      field: "businessHours",
      status: "pending",
      notes: "Confirm showroom/yard opening hours and Sunday/holiday schedule."
    },
    {
      id: "inventory-brands",
      label: "Actual Product Categories, Brands & Delivery Coverage",
      field: "categories / brands",
      status: "pending",
      notes: "Verify which of the 10 provisional categories are supplied and add approved partner brand logos."
    },
    {
      id: "media-reviews",
      label: "Original Business Photographs & Customer Reviews",
      field: "images / testimonials",
      status: "pending",
      notes: "Replace stock photography with authentic store, warehouse, or site photos and verified Google Reviews."
    }
  ]
};
