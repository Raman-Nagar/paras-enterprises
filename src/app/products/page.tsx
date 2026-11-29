import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CategoryGrid } from "@/components/products/CategoryGrid";
import { EnquiryBuilder } from "@/components/products/EnquiryBuilder";
import { PROVISIONAL_CATALOG_NOTE } from "@/data/categories";

export const metadata: Metadata = buildPageMetadata({
  title: "Building Material Categories",
  description:
    "Search and filter building material categories including cement, TMT steel, bricks, sand & aggregates, plumbing, electrical, tiles, paints, waterproofing, and hardware.",
  path: "/products",
  keywords: [
    "Cement Supplier in Indore",
    "TMT Steel Supplier in Indore",
    "Building Material Categories"
  ]
});

export default function ProductsPage() {
  return (
    <>
      <section className="border-b border-white/10 bg-[#171B20] py-16 text-white lg:py-20">
        <Container>
          <Breadcrumbs
            theme="dark"
            items={[{ label: "Home", href: "/" }, { label: "Products" }]}
          />

          <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.2em] text-[#E87532] uppercase">
                <span className="h-1.5 w-6 bg-[#E87532]" aria-hidden="true" />
                Material Directory
              </span>
              <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl">
                Building Material Categories.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-white/75">
                Search by material keyword, filter by construction phase, or add multiple categories to your Quote Enquiry Builder.
              </p>
            </div>

            <p className="max-w-sm border-l-2 border-[#E87532] pl-4 text-xs leading-relaxed text-white/65">
              {PROVISIONAL_CATALOG_NOTE}
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-[#E5E3DE] bg-[#F7F6F2] py-16 lg:py-20">
        <Container>
          <h2 className="sr-only">Browse Building Material Categories</h2>
          <CategoryGrid enableSearch />
        </Container>
      </section>

      <section id="quote-builder" className="bg-white py-16 lg:py-24">
        <Container>
          <div className="mb-8 max-w-2xl">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.2em] text-[#5C636B] uppercase">
              <span className="h-1.5 w-6 bg-[#E87532]" aria-hidden="true" />
              Multi-Category Requirement Tool
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold text-[#20252B] sm:text-4xl">
              Build a Combined Material Enquiry
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C636B] sm:text-base">
              Select all material categories needed for your site, optionally specify approximate quantities and units, and send or attach the list to your quotation request.
            </p>
          </div>

          <EnquiryBuilder />
        </Container>
      </section>
    </>
  );
}
