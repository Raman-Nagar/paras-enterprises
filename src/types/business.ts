export interface SocialLink {
  label: string;
  href: string;
}

export type IdentityVerificationStatus =
  | "pending_owner_confirmation"
  | "verified";

export interface BusinessConfig {
  businessName: string;
  shortName: string;
  positioning: string;
  tagline: string;
  secondaryTagline: string;
  description: string;
  city: string;
  state: string;
  country: string;
  fullAddress: string | null;
  phone: string | null;
  email: string | null;
  whatsappNumber: string | null;
  googleMapsUrl: string | null;
  businessHours: string | null;
  socialLinks: SocialLink[];
  verifiedBusinessDetails: boolean;
  identityVerificationStatus: IdentityVerificationStatus;
  previewMode: boolean;
  siteUrl: string;
  previewNotice: string;
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface SolutionStage {
  number: string;
  title: string;
  summary: string;
  categories: string[];
  categorySlugs: string[];
}

export interface ValueProposition {
  number: string;
  title: string;
  description: string;
  iconName: "layers" | "clipboard" | "sliders" | "message";
}

export interface ProjectApplication {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  typicalMaterials: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
