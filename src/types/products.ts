export type MaterialGroup =
  | "All"
  | "Structural & Core"
  | "MEP & Utilities"
  | "Finishes & Surface"
  | "Protection & Hardware";

export interface MaterialCategory {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  group: Exclude<MaterialGroup, "All">;
  tagline: string;
  description: string;
  overview: string;
  seoTitle: string;
  seoDescription: string;
  image: string;
  imageAlt: string;
  keywords: string[];
  materialExamples: string[];
  typicalUseCases: string[];
  recommendedUnits: string[];
  stageNumber: string;
  featured: boolean;
  relatedSlugs: string[];
}

export interface FeaturedMaterial {
  id: string;
  categorySlug: string;
  title: string;
  categoryLabel: string;
  description: string;
  image: string;
  imageAlt: string;
  statusLabel: string;
}

export interface QuoteBuilderItem {
  id: string;
  categorySlug: string;
  categoryTitle: string;
  quantity: string;
  unit: string;
  notes: string;
}
