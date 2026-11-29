import type {
  ProjectApplication,
  SolutionStage,
  ValueProposition
} from "@/types/business";
import type { FeaturedMaterial } from "@/types/products";

/**
 * PROVISIONAL SHOWCASE & SOLUTIONS DATA
 * -----------------------------------------------------------------------------
 * All featured selections, lifecycle stages, and project application sections
 * serve as illustrative content for the Paras Enterprises client preview.
 * Do NOT treat displayed categories as confirmed live inventory until verified
 * with the business owner.
 */

export const solutionStages: SolutionStage[] = [
  {
    number: "01",
    title: "Foundation",
    summary:
      "Cement, graded sand, coarse aggregates, and integral base-protection materials for footings and plinths.",
    categories: ["Cement & Concrete", "Sand & Aggregates"],
    categorySlugs: ["cement-and-concrete", "sand-and-aggregates"]
  },
  {
    number: "02",
    title: "Structure",
    summary:
      "Reinforcement TMT steel, masonry bricks, AAC blocks, and binding essentials that form the structural frame.",
    categories: ["Steel & TMT Bars", "Bricks & Blocks"],
    categorySlugs: ["steel-and-tmt-bars", "bricks-and-blocks"]
  },
  {
    number: "03",
    title: "Essential Systems",
    summary:
      "Concealed plumbing piping, drainage networks, electrical conduits, and distribution safety components.",
    categories: ["Plumbing Materials", "Electrical Materials"],
    categorySlugs: ["plumbing-materials", "electrical-materials"]
  },
  {
    number: "04",
    title: "Finishing",
    summary:
      "Vitrified and ceramic tiles, adhesives, wall putty, primers, and architectural paints that define the interior.",
    categories: ["Tiles & Flooring", "Paints & Finishing"],
    categorySlugs: ["tiles-and-flooring", "paints-and-finishing"]
  },
  {
    number: "05",
    title: "Protection",
    summary:
      "Terrace and wet-area waterproofing systems, construction chemicals, fasteners, and architectural hardware.",
    categories: ["Waterproofing & Chemicals", "Hardware & Accessories"],
    categorySlugs: ["waterproofing-and-construction-chemicals", "hardware-and-accessories"]
  }
];

export const valuePropositions: ValueProposition[] = [
  {
    number: "01",
    title: "Complete Material Solutions",
    description:
      "Organize structural, utility, and finishing material enquiries under one coordinated sourcing roof rather than juggling disconnected channels.",
    iconName: "layers"
  },
  {
    number: "02",
    title: "Quality-Focused Selection",
    description:
      "Structured around dependable material categories suited for lasting residential, commercial, and industrial construction.",
    iconName: "shield"
  },
  {
    number: "03",
    title: "Convenient Enquiries",
    description:
      "Build a multi-category material requirement list online and submit structured project details in minutes.",
    iconName: "clipboard"
  },
  {
    number: "04",
    title: "Customer-Centric Support",
    description:
      "Clear communication pathways designed for homeowners, site engineers, and procurement teams to discuss requirements directly.",
    iconName: "headphones"
  },
  {
    number: "05",
    title: "Construction Requirement Assistance",
    description:
      "From foundation stages to final surface finishes, plan material categories alongside each milestone of your build.",
    iconName: "compass"
  }
];

export const featuredMaterials: FeaturedMaterial[] = [
  {
    id: "feat-cement",
    categorySlug: "cement-and-concrete",
    title: "Structural Cement & Concrete Essentials",
    categoryLabel: "Foundation & RCC",
    description:
      "Core cementitious material categories suited for footings, columns, slabs, and plastering work.",
    image: "/products/cement-concrete.jpg",
    imageAlt: "Concrete construction pour and structural formwork",
    verificationNote: "Illustrative category — confirm stocked brands and grades with owner."
  },
  {
    id: "feat-steel",
    categorySlug: "steel-and-tmt-bars",
    title: "TMT Reinforcement & Structural Steel",
    categoryLabel: "Structural Framing",
    description:
      "Reinforcement bar and binding steel categories built around structural load-bearing requirements.",
    image: "/products/steel-tmt-bars.jpg",
    imageAlt: "Bundled steel reinforcement bars on a construction site",
    verificationNote: "Illustrative category — confirm available diameters and brands with owner."
  },
  {
    id: "feat-tiles",
    categorySlug: "tiles-and-flooring",
    title: "Architectural Tiles & Surface Finishes",
    categoryLabel: "Interior & Exterior",
    description:
      "Flooring, wall cladding, and adhesive categories curated for durable residential and commercial interiors.",
    image: "/products/tiles-flooring.jpg",
    imageAlt: "Contemporary architectural corridor with tiled flooring",
    verificationNote: "Illustrative category — confirm surface collections with owner."
  },
  {
    id: "feat-waterproofing",
    categorySlug: "waterproofing-and-construction-chemicals",
    title: "Waterproofing & Protection Systems",
    categoryLabel: "Structural Longevity",
    description:
      "Moisture-barrier coatings, concrete admixtures, and repair chemical categories for long-term durability.",
    image: "/products/waterproofing-chemicals.jpg",
    imageAlt: "Architectural concrete facade engineered for weather protection",
    verificationNote: "Illustrative category — confirm chemical systems with owner."
  }
];

export const projectApplications: ProjectApplication[] = [
  {
    id: "app-residential",
    number: "01",
    title: "Residential Construction",
    subtitle: "Independent homes, villas & duplex builds",
    description:
      "Support homeowners and site supervisors with structured material discovery from excavation through final handover.",
    image: "/images/app-residential.jpg",
    imageAlt: "Contemporary residential architectural exterior (illustrative stock photo)",
    typicalMaterials: ["Cement & Concrete", "Steel & TMT Bars", "Tiles & Flooring", "Paints & Finishing"]
  },
  {
    id: "app-commercial",
    number: "02",
    title: "Commercial Construction",
    subtitle: "Offices, retail spaces & mixed-use buildings",
    description:
      "Coordinate multi-category structural, electrical, plumbing, and finishing requirements for commercial schedules.",
    image: "/images/app-commercial.jpg",
    imageAlt: "Modern commercial building facade with clean architectural geometry (illustrative stock photo)",
    typicalMaterials: ["Structural Steel", "Electrical Materials", "Plumbing Materials", "Waterproofing"]
  },
  {
    id: "app-industrial",
    number: "03",
    title: "Industrial Construction",
    subtitle: "Warehouses, workshops & utility facilities",
    description:
      "Plan heavy-duty flooring, masonry, structural steel, and protective chemical enquiries for industrial sites.",
    image: "/images/app-industrial.jpg",
    imageAlt: "Industrial warehouse building exterior and concrete yard (illustrative stock photo)",
    typicalMaterials: ["Cement & Concrete", "Sand & Aggregates", "Steel & TMT Bars", "Hardware & Fasteners"]
  },
  {
    id: "app-renovation",
    number: "04",
    title: "Renovation & Improvement",
    subtitle: "Remodelling, waterproofing & interior upgrades",
    description:
      "Simplify smaller-batch material sourcing for bathroom remodels, terrace waterproofing, repainting, and hardware replacements.",
    image: "/images/app-renovation.jpg",
    imageAlt: "Modern interior space undergoing residential renovation (illustrative stock photo)",
    typicalMaterials: ["Waterproofing Chemicals", "Tiles & Flooring", "Paints & Finishing", "Plumbing & Electrical"]
  }
];
