import type { MaterialCategory, MaterialGroup } from "@/types/products";

/**
 * SAMPLE PRODUCT CATEGORIES — PRODUCT SPECIFICATIONS FOR DEMONSTRATION ONLY
 * -----------------------------------------------------------------------------
 * All 10 categories, illustrative material examples, and descriptions below are
 * sample preview entries. Exact availability, brands, grades, and inventory
 * must be confirmed with Paras Enterprises. Do NOT display prices or stock.
 */

export const PROVISIONAL_CATALOG_NOTE =
  "Sample Product Categories · Product specifications for demonstration only. Availability on request after owner confirmation.";

export const MATERIAL_GROUPS: MaterialGroup[] = [
  "All",
  "Structural & Core",
  "MEP & Utilities",
  "Finishes & Surface",
  "Protection & Hardware"
];

export const materialCategories: MaterialCategory[] = [
  {
    id: "cat-01",
    slug: "cement-and-concrete",
    number: "01",
    title: "Cement & Concrete",
    shortTitle: "Cement & Concrete",
    group: "Structural & Core",
    tagline: "Core binding materials for structural strength and durable foundations.",
    description:
      "Essential cement grades and concrete-related material options suited for residential, commercial, and structural builds.",
    overview:
      "Foundations, columns, slabs, and masonry depend on consistent cementitious materials. Explore illustrative cement and concrete material categories and share your project requirements for availability on request.",
    seoTitle: "Cement & Concrete Material Enquiry",
    seoDescription:
      "Explore sample Cement & Concrete categories including OPC, PPC, and mortar essentials for residential and commercial construction enquiries.",
    image: "/products/cement-concrete.jpg",
    imageAlt: "Concrete construction formwork and structural pour at a building site",
    keywords: [
      "cement",
      "opc",
      "ppc",
      "concrete",
      "mortar",
      "foundation",
      "slab",
      "footing",
      "rcc",
      "plastering"
    ],
    materialExamples: [
      "Ordinary Portland Cement (OPC) grade categories (illustrative)",
      "Portland Pozzolana Cement (PPC) categories (illustrative)",
      "Masonry & plastering cement options (illustrative)",
      "Concrete batching & site mix essentials (illustrative)"
    ],
    typicalUseCases: [
      "RCC foundations, footings, beams, and roof slabs",
      "Brickwork mortar and internal or external wall plastering",
      "Structural columns and commercial floor screeds"
    ],
    recommendedUnits: ["Bags", "Tons", "Metric Tons", "As required"],
    stageNumber: "01",
    featured: true,
    relatedSlugs: [
      "steel-and-tmt-bars",
      "sand-and-aggregates",
      "waterproofing-and-construction-chemicals"
    ]
  },
  {
    id: "cat-02",
    slug: "steel-and-tmt-bars",
    number: "02",
    title: "Steel & TMT Bars",
    shortTitle: "Steel & TMT Bars",
    group: "Structural & Core",
    tagline: "Reinforcement steel and structural sections engineered for load-bearing builds.",
    description:
      "Structural reinforcement bars, binding wire, and steel sections supporting framework integrity from plinth to roof.",
    overview:
      "Reinforcement steel forms the structural skeleton of RCC buildings. Share your required bar diameters, project stage, or structural schedule to enquire about suitable steel options.",
    seoTitle: "Steel & TMT Bars Material Enquiry",
    seoDescription:
      "Browse illustrative Steel & TMT Bars categories covering reinforcement bars, binding wire, and structural sections for construction quotations.",
    image: "/products/steel-tmt-bars.jpg",
    imageAlt: "Stacked steel reinforcement bars on an active construction site",
    keywords: [
      "steel",
      "tmt",
      "rebar",
      "reinforcement",
      "bars",
      "sariya",
      "binding wire",
      "structural steel",
      "columns",
      "beams"
    ],
    materialExamples: [
      "Thermo-Mechanically Treated (TMT) bar categories (illustrative)",
      "Mild steel binding wire & stirrup essentials (illustrative)",
      "Structural steel angles, channels & flats (illustrative)",
      "Welded wire mesh & fabrication sections (illustrative)"
    ],
    typicalUseCases: [
      "Column, beam, and slab reinforcement grids",
      "Independent residential and multi-storey framing",
      "Commercial and industrial structural fabrication"
    ],
    recommendedUnits: ["Tons", "Kg", "Bundles", "As required"],
    stageNumber: "02",
    featured: true,
    relatedSlugs: [
      "cement-and-concrete",
      "bricks-and-blocks",
      "hardware-and-accessories"
    ]
  },
  {
    id: "cat-03",
    slug: "bricks-and-blocks",
    number: "03",
    title: "Bricks & Blocks",
    shortTitle: "Bricks & Blocks",
    group: "Structural & Core",
    tagline: "Masonry units for load-bearing walls, partitions, and thermal comfort.",
    description:
      "Clay bricks, fly ash bricks, AAC blocks, and concrete masonry units for efficient wall construction.",
    overview:
      "Selecting the right walling unit influences structural dead load, thermal insulation, plaster consumption, and masonry speed. Submit an enquiry across standard brick and block categories.",
    seoTitle: "Bricks & Blocks Category Overview",
    seoDescription:
      "Explore sample Bricks & Blocks categories including clay bricks, fly ash bricks, AAC lightweight blocks, and concrete masonry units.",
    image: "/products/bricks-blocks.jpg",
    imageAlt: "Stacked masonry bricks aligned cleanly for construction walling",
    keywords: [
      "bricks",
      "blocks",
      "aac",
      "fly ash",
      "red brick",
      "concrete block",
      "masonry",
      "wall",
      "partition",
      "paver"
    ],
    materialExamples: [
      "Clay bricks & machine-moulded brick options (illustrative)",
      "Fly ash bricks for uniform masonry (illustrative)",
      "Autoclaved Aerated Concrete (AAC) lightweight blocks (illustrative)",
      "Solid & hollow concrete blocks and block adhesives (illustrative)"
    ],
    typicalUseCases: [
      "Exterior boundary and load-bearing walls",
      "Lightweight multi-storey partition walls",
      "Commercial bay enclosures and compound masonry"
    ],
    recommendedUnits: ["Pieces", "Pallets", "Cubic Meters", "As required"],
    stageNumber: "02",
    featured: true,
    relatedSlugs: [
      "cement-and-concrete",
      "sand-and-aggregates",
      "steel-and-tmt-bars"
    ]
  },
  {
    id: "cat-04",
    slug: "sand-and-aggregates",
    number: "04",
    title: "Sand & Aggregates",
    shortTitle: "Sand & Aggregates",
    group: "Structural & Core",
    tagline: "Graded sand and crushed stone aggregates for concrete, mortar, and site prep.",
    description:
      "Fine and coarse aggregates essential for concreting, masonry mortar, plastering, and sub-base work.",
    overview:
      "Consistent grading and cleanliness in sand and coarse aggregates are vital for workable mixes and concrete density. Share your site location and approximate volume to request availability.",
    seoTitle: "Sand & Aggregates Material Categories",
    seoDescription:
      "View sample Sand & Aggregates categories including plaster sand, M-Sand, and crushed stone aggregates for construction projects.",
    image: "/products/sand-aggregates.jpg",
    imageAlt: "Graded construction aggregates and mineral material stockpiles",
    keywords: [
      "sand",
      "aggregates",
      "gitti",
      "reti",
      "m-sand",
      "crushed stone",
      "gravel",
      "ballast",
      "plaster sand"
    ],
    materialExamples: [
      "River sand & manufactured sand (M-Sand) categories (illustrative)",
      "Plaster-grade fine sand options (illustrative)",
      "Crushed stone coarse aggregate sizes (illustrative)",
      "Site filling & sub-base aggregate materials (illustrative)"
    ],
    typicalUseCases: [
      "On-site concrete mixing and slab casting",
      "Brickwork mortar and smooth wall plastering",
      "Plinth filling, levelling, and driveway sub-base"
    ],
    recommendedUnits: [
      "Cubic Feet (Cu. Ft.)",
      "Tons",
      "Tipper / Load",
      "As required"
    ],
    stageNumber: "01",
    featured: false,
    relatedSlugs: [
      "cement-and-concrete",
      "bricks-and-blocks",
      "waterproofing-and-construction-chemicals"
    ]
  },
  {
    id: "cat-05",
    slug: "plumbing-materials",
    number: "05",
    title: "Plumbing Materials",
    shortTitle: "Plumbing",
    group: "MEP & Utilities",
    tagline: "Piping systems, fittings, valves, and drainage components for reliable water flow.",
    description:
      "CPVC, UPVC, SWR piping, valves, traps, and concealed plumbing essentials for residential and commercial layouts.",
    overview:
      "Concealed water lines and drainage networks require dependable pipes, solvent cements, and fittings before plastering and tiling begin. Enquire with your plumbing schedule or requirement list.",
    seoTitle: "Plumbing Materials & Piping Categories",
    seoDescription:
      "Explore sample Plumbing Materials including CPVC, UPVC, SWR pipes, fittings, valves, and drainage components for project enquiries.",
    image: "/products/plumbing-materials.jpg",
    imageAlt: "Plumbing pipes and concealed utility installation on a construction site",
    keywords: [
      "plumbing",
      "pipes",
      "cpvc",
      "upvc",
      "pvc",
      "swr",
      "fittings",
      "valves",
      "drainage",
      "water supply",
      "sanitary"
    ],
    materialExamples: [
      "CPVC & UPVC pressure pipes and fittings (illustrative)",
      "SWR drainage and soil-waste-rainwater piping (illustrative)",
      "Ball valves, gate valves, traps, and floor drains (illustrative)",
      "Solvent cements, clamps, and concealed fixtures (illustrative)"
    ],
    typicalUseCases: [
      "Hot and cold domestic water distribution lines",
      "Bathroom, kitchen, and utility drainage stacks",
      "Rainwater harvesting and overhead tank plumbing"
    ],
    recommendedUnits: ["Lengths / Pipes", "Pieces", "Sets", "As required"],
    stageNumber: "03",
    featured: true,
    relatedSlugs: [
      "electrical-materials",
      "waterproofing-and-construction-chemicals",
      "tiles-and-flooring"
    ]
  },
  {
    id: "cat-06",
    slug: "electrical-materials",
    number: "06",
    title: "Electrical Materials",
    shortTitle: "Electrical",
    group: "MEP & Utilities",
    tagline: "Conduits, wiring, switchgear, and distribution essentials built for safety.",
    description:
      "PVC conduits, concealed boxes, wires, cables, MCB distribution boards, and modular accessories.",
    overview:
      "Electrical rough-in happens alongside slab casting and wall chasing. Organize conduit, wiring, and circuit protection enquiries early so site work remains coordinated.",
    seoTitle: "Electrical Materials & Wiring Categories",
    seoDescription:
      "Review sample Electrical Materials categories covering PVC conduits, building wires, switchgear, and distribution essentials.",
    image: "/products/electrical-materials.jpg",
    imageAlt: "Structured electrical cabling and distribution panel wiring",
    keywords: [
      "electrical",
      "wires",
      "cables",
      "conduit",
      "switches",
      "mcb",
      "distribution board",
      "earthing",
      "lighting"
    ],
    materialExamples: [
      "PVC electrical conduits, bends & junction boxes (illustrative)",
      "Flame-retardant building wires & cables (illustrative)",
      "MCBs, RCCBs, isolators & distribution boards (illustrative)",
      "Modular switch plates, sockets & earthing accessories (illustrative)"
    ],
    typicalUseCases: [
      "Slab and wall concealed electrical conduiting",
      "Main panel distribution and circuit protection",
      "Residential, office, and commercial lighting circuits"
    ],
    recommendedUnits: ["Coils", "Meters", "Pieces / Boxes", "As required"],
    stageNumber: "03",
    featured: false,
    relatedSlugs: [
      "plumbing-materials",
      "hardware-and-accessories",
      "paints-and-finishing"
    ]
  },
  {
    id: "cat-07",
    slug: "tiles-and-flooring",
    number: "07",
    title: "Tiles & Flooring",
    shortTitle: "Tiles & Flooring",
    group: "Finishes & Surface",
    tagline: "Architectural floor, wall, and elevation surfaces for enduring interiors.",
    description:
      "Vitrified tiles, ceramic wall tiles, parking tiles, adhesives, and grouts for residential and commercial spaces.",
    overview:
      "Flooring and wall cladding define the tactile character of a finished project. Connect to discuss surface formats, approximate square footage, and compatible tile-fixing materials.",
    seoTitle: "Tiles & Flooring Material Categories",
    seoDescription:
      "Discover illustrative Tiles & Flooring categories including vitrified floor tiles, ceramic wall tiles, exterior pavers, adhesives, and grouts.",
    image: "/products/tiles-flooring.jpg",
    imageAlt: "Contemporary architectural corridor with polished stone and tile flooring",
    keywords: [
      "tiles",
      "flooring",
      "vitrified",
      "ceramic",
      "porcelain",
      "marble",
      "granite",
      "tile adhesive",
      "grout",
      "paver"
    ],
    materialExamples: [
      "Vitrified & porcelain floor tile categories (illustrative)",
      "Bathroom & kitchen ceramic wall tiles (illustrative)",
      "Exterior & parking tile options (illustrative)",
      "Tile adhesives, spacers & epoxy grouts (illustrative)"
    ],
    typicalUseCases: [
      "Living spaces, bedrooms, and commercial lobbies",
      "Wet areas, bathrooms, and kitchen backsplashes",
      "Exterior driveways, porches, and terrace flooring"
    ],
    recommendedUnits: ["Sq. ft.", "Boxes", "Pieces", "As required"],
    stageNumber: "04",
    featured: true,
    relatedSlugs: [
      "paints-and-finishing",
      "waterproofing-and-construction-chemicals",
      "plumbing-materials"
    ]
  },
  {
    id: "cat-08",
    slug: "paints-and-finishing",
    number: "08",
    title: "Paints & Finishing",
    shortTitle: "Paints & Finishing",
    group: "Finishes & Surface",
    tagline: "Primers, wall putty, emulsions, and exterior coatings for a refined finish.",
    description:
      "Interior and exterior emulsions, cementitious wall putty, primers, wood coatings, and application tools.",
    overview:
      "Surface preparation and architectural coatings protect masonry while elevating every room and facade. Submit an enquiry for interior, exterior, putty, and primer requirements.",
    seoTitle: "Paints & Finishing Material Categories",
    seoDescription:
      "Explore sample Paints & Finishing categories including wall putty, interior/exterior primers, emulsions, and coating tools.",
    image: "/products/paints-finishing.jpg",
    imageAlt: "Clean paint roller and finishing tray prepared for interior wall coating",
    keywords: [
      "paint",
      "putty",
      "primer",
      "emulsion",
      "distemper",
      "exterior paint",
      "texture",
      "enamel",
      "finishing"
    ],
    materialExamples: [
      "Wall putty & surface-levelling base coats (illustrative)",
      "Interior & exterior primers and sealers (illustrative)",
      "Matte, sheen & weather-resistant emulsions (illustrative)",
      "Wood finishes, enamels & application rollers/brushes (illustrative)"
    ],
    typicalUseCases: [
      "New wall surface preparation and putty skimming",
      "Weather-shielding exterior building elevations",
      "Interior repainting and commercial fit-outs"
    ],
    recommendedUnits: ["Litres", "Buckets / Drums", "Kg (Putty)", "As required"],
    stageNumber: "04",
    featured: false,
    relatedSlugs: [
      "tiles-and-flooring",
      "waterproofing-and-construction-chemicals",
      "hardware-and-accessories"
    ]
  },
  {
    id: "cat-09",
    slug: "waterproofing-and-construction-chemicals",
    number: "09",
    title: "Waterproofing & Construction Chemicals",
    shortTitle: "Waterproofing",
    group: "Protection & Hardware",
    tagline: "Admixtures, damp-proofing coatings, and bonding agents that protect structures.",
    description:
      "Integral waterproofing compounds, terrace coatings, tile adhesives, crack fillers, and concrete admixtures.",
    overview:
      "Protecting foundations, basements, bathrooms, and terraces from moisture helps prevent long-term structural deterioration. Share your site stage to discuss protective chemical categories.",
    seoTitle: "Waterproofing & Construction Chemicals Enquiry",
    seoDescription:
      "Browse sample Waterproofing & Construction Chemicals including integral compounds, terrace coatings, bonding agents, and admixtures.",
    image: "/products/waterproofing-chemicals.jpg",
    imageAlt: "Architectural concrete facade engineered for durability and weather resistance",
    keywords: [
      "waterproofing",
      "chemicals",
      "admixture",
      "damp proof",
      "terrace coating",
      "bonding agent",
      "sealant",
      "grout",
      "repair"
    ],
    materialExamples: [
      "Integral liquid waterproofing for concrete & plaster (illustrative)",
      "Elastomeric terrace & roof waterproofing coatings (illustrative)",
      "Sunken-area bathroom & basement damp-proofing (illustrative)",
      "Concrete bonding agents, crack fillers & admixtures (illustrative)"
    ],
    typicalUseCases: [
      "Foundation, retaining wall, and basement protection",
      "Sunken bathroom slabs and overhead water tanks",
      "Terrace heat-reflective and rainwater sealing"
    ],
    recommendedUnits: ["Litres", "Kg", "Cans / Drums", "As required"],
    stageNumber: "05",
    featured: true,
    relatedSlugs: [
      "cement-and-concrete",
      "tiles-and-flooring",
      "paints-and-finishing"
    ]
  },
  {
    id: "cat-10",
    slug: "hardware-and-accessories",
    number: "10",
    title: "Hardware & Accessories",
    shortTitle: "Hardware",
    group: "Protection & Hardware",
    tagline: "Fasteners, architectural fittings, anchors, and essential site hardware.",
    description:
      "Fasteners, hinges, locks, anchor bolts, door fittings, and everyday construction site accessories.",
    overview:
      "From structural anchor fasteners and shuttering consumables to final door hardware, having dependable accessories avoids delays during installation and handover.",
    seoTitle: "Hardware & Construction Accessories Categories",
    seoDescription:
      "Explore sample Hardware & Accessories categories including fasteners, bolts, hinges, architectural fittings, and site tools.",
    image: "/products/hardware-accessories.jpg",
    imageAlt: "Precision steel hex bolts and structural fasteners arranged in bulk",
    keywords: [
      "hardware",
      "fasteners",
      "bolts",
      "screws",
      "hinges",
      "locks",
      "handles",
      "anchors",
      "nails",
      "tools"
    ],
    materialExamples: [
      "Anchor fasteners, hex bolts, screws & nails (illustrative)",
      "Door hinges, tower bolts, locks & handles (illustrative)",
      "Shuttering accessories, wire mesh & consumables (illustrative)",
      "Measurement, cutting & masonry hand-tool essentials (illustrative)"
    ],
    typicalUseCases: [
      "Carpentry, door frame, and window installation",
      "Structural steel and MEP bracket anchoring",
      "Day-to-day construction site finishing and fit-out"
    ],
    recommendedUnits: ["Pieces", "Boxes", "Sets", "As required"],
    stageNumber: "05",
    featured: false,
    relatedSlugs: [
      "steel-and-tmt-bars",
      "electrical-materials",
      "paints-and-finishing"
    ]
  }
];

export function getCategoryBySlug(slug: string): MaterialCategory | undefined {
  return materialCategories.find((category) => category.slug === slug);
}

export function getRelatedCategories(category: MaterialCategory): MaterialCategory[] {
  return category.relatedSlugs
    .map((slug) => getCategoryBySlug(slug))
    .filter((item): item is MaterialCategory => Boolean(item));
}
