export interface SocialLink {
  label: string;
  href: string;
}

export interface VerificationChecklistItem {
  id: string;
  label: string;
  field: string;
  status: "pending" | "verified";
  notes: string;
}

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
  whatsappNumber: string | null;
  email: string | null;
  googleMapsUrl: string | null;
  businessHours: string | null;
  socialLinks: SocialLink[];
  verifiedBusinessDetails: boolean;
  siteUrl: string;
  previewNotice: string;
  verificationChecklist: VerificationChecklistItem[];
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
  iconName: "layers" | "shield" | "clipboard" | "headphones" | "compass";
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
