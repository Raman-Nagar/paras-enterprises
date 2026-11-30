import type {
  FAQItem,
  ProcessStep,
  ProjectApplication,
  SolutionStage,
  ValueProposition
} from "@/types/business";
import type { FeaturedMaterial } from "@/types/products";

/**
 * ILLUSTRATIVE PREVIEW DATA — SOLUTIONS, SHOWCASE, WORKFLOW & FAQ
 * -----------------------------------------------------------------------------
 * All items below represent proposed service structures, sample category
 * highlights, and generic enquiry FAQs for the Paras Enterprises preview.
 * Confirm exact offerings, stocked brands, and operational terms with the owner.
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
    categorySlugs: [
      "waterproofing-and-construction-chemicals",
      "hardware-and-accessories"
    ]
  }
];

export const valuePropositions: ValueProposition[] = [
  {
    number: "01",
    title: "Organised Product Discovery",
    description:
      "Browse 10 structured building material categories with search, group filters, and typical site applications before initiating an enquiry.",
    iconName: "layers"
  },
  {
    number: "02",
    title: "Convenient Quotations",
    description:
      "Compile multiple categories with approximate quantities and units into one shortlist rather than sending fragmented messages.",
    iconName: "clipboard"
  },
  {
    number: "03",
    title: "Requirement-Based Enquiries",
    description:
      "Specify your project type, site locality, and construction stage so discussions focus immediately on what your build requires.",
    iconName: "sliders"
  },
  {
    number: "04",
    title: "Clear Communication Process",
    description:
      "Structured quotation summaries ready to share cleanly via official communication channels once business details are confirmed.",
    iconName: "message"
  }
];

export const featuredMaterials: FeaturedMaterial[] = [
  {
    id: "feat-cement",
    categorySlug: "cement-and-concrete",
    title: "Structural Cement & Concrete Essentials",
    categoryLabel: "Sample Category · Foundation & RCC",
    description:
      "Illustrative cementitious material category suited for footings, columns, slabs, and plastering work.",
    image: "/products/cement-concrete.jpg",
    imageAlt: "Concrete construction pour and structural formwork",
    statusLabel: "Availability on Request"
  },
  {
    id: "feat-steel",
    categorySlug: "steel-and-tmt-bars",
    title: "TMT Reinforcement & Structural Steel",
    categoryLabel: "Sample Category · Structural Framing",
    description:
      "Illustrative reinforcement bar and binding steel category organized around structural load-bearing builds.",
    image: "/products/steel-tmt-bars.jpg",
    imageAlt: "Bundled steel reinforcement bars on a construction site",
    statusLabel: "Availability on Request"
  },
  {
    id: "feat-tiles",
    categorySlug: "tiles-and-flooring",
    title: "Architectural Tiles & Surface Finishes",
    categoryLabel: "Sample Category · Interior & Exterior",
    description:
      "Illustrative flooring, wall cladding, and adhesive categories curated for durable residential and commercial spaces.",
    image: "/products/tiles-flooring.jpg",
    imageAlt: "Contemporary architectural corridor with tiled flooring",
    statusLabel: "Availability on Request"
  },
  {
    id: "feat-waterproofing",
    categorySlug: "waterproofing-and-construction-chemicals",
    title: "Waterproofing & Protection Systems",
    categoryLabel: "Sample Category · Structural Longevity",
    description:
      "Illustrative moisture-barrier coatings, concrete admixtures, and repair chemical categories for long-term durability.",
    image: "/products/waterproofing-chemicals.jpg",
    imageAlt: "Architectural concrete facade engineered for weather protection",
    statusLabel: "Availability on Request"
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
    typicalMaterials: [
      "Cement & Concrete",
      "Steel & TMT Bars",
      "Tiles & Flooring",
      "Paints & Finishing"
    ]
  },
  {
    id: "app-commercial",
    number: "02",
    title: "Commercial Construction",
    subtitle: "Offices, retail spaces & mixed-use buildings",
    description:
      "Coordinate multi-category structural, electrical, plumbing, and finishing requirements for commercial schedules.",
    image: "/images/app-commercial.jpg",
    imageAlt:
      "Modern commercial building facade with clean architectural geometry (illustrative stock photo)",
    typicalMaterials: [
      "Structural Steel",
      "Electrical Materials",
      "Plumbing Materials",
      "Waterproofing"
    ]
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
    typicalMaterials: [
      "Cement & Concrete",
      "Sand & Aggregates",
      "Steel & TMT Bars",
      "Hardware & Fasteners"
    ]
  },
  {
    id: "app-renovation",
    number: "04",
    title: "Renovation & Improvement",
    subtitle: "Remodelling, waterproofing & interior upgrades",
    description:
      "Simplify smaller-batch material enquiries for bathroom remodels, terrace waterproofing, repainting, and hardware replacements.",
    image: "/images/app-renovation.jpg",
    imageAlt: "Modern interior space undergoing residential renovation (illustrative stock photo)",
    typicalMaterials: [
      "Waterproofing Chemicals",
      "Tiles & Flooring",
      "Paints & Finishing",
      "Plumbing & Electrical"
    ]
  }
];

export const howItWorksSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Explore Categories",
    description:
      "Browse or search the 10 building material categories to identify the structural, utility, or finishing groups needed for your stage of work."
  },
  {
    number: "02",
    title: "Add Requirements",
    description:
      "Use the Quote Enquiry Builder to shortlist multiple categories with optional estimated quantities, measurement units, and specification notes."
  },
  {
    number: "03",
    title: "Submit Quotation Request",
    description:
      "Complete the structured enquiry form with your project type, site location, and timeline to generate an organized quotation summary."
  },
  {
    number: "04",
    title: "Discuss Requirements",
    description:
      "Review availability, specific brand or grade preferences, and project schedules directly once the business contact channel is confirmed."
  }
];

export const faqItems: FAQItem[] = [
  {
    id: "faq-bulk-enquiries",
    question: "Can I request a quotation for multiple material categories at once?",
    answer:
      "Yes. You can add multiple categories—such as Cement & Concrete, Steel & TMT Bars, and Plumbing Materials—to the Quote Enquiry Builder, enter optional quantities and notes for each item, and include the entire list with your quotation request."
  },
  {
    id: "faq-specifications",
    question: "Are the listed product categories and specifications final confirmed inventory?",
    answer:
      "No. The categories and material examples shown in this preview are illustrative samples for demonstration only. Exact product availability, stocked brands, grades, and dimensions are confirmed directly with the business owner."
  },
  {
    id: "faq-bulk-orders",
    question: "How should I share bulk or contractor bill-of-quantity requirements?",
    answer:
      "Select 'Contractor / Bulk Supply' or 'Commercial Construction' under Project Type in the quotation form, attach your target categories via the Quote Builder, and note your approximate quantities and construction phase in the message field."
  },
  {
    id: "faq-pricing-availability",
    question: "Why are product prices not displayed on the catalogue pages?",
    answer:
      "Building material rates fluctuate with market conditions, required grades, order volume, and project location. Submitting a requirement-based quotation request allows the supplier to respond with current availability and accurate project pricing."
  },
  {
    id: "faq-incomplete-quantities",
    question: "What if I do not know my exact quantities yet?",
    answer:
      "Quantity fields in both the Quote Enquiry Builder and the Quotation Form are optional. You can select the relevant material categories and share your project type and stage so requirements can be clarified during follow-up."
  }
];
