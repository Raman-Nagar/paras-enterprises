import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CategoryGrid } from "@/components/products/CategoryGrid";
import { PROVISIONAL_CATALOG_NOTE } from "@/data/categories";

export function ProductCategories() {
  return (
    <section
      id="materials"
      className="border-b border-[#E5E3DE] bg-white py-20 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Material Catalogue"
          title="Materials That Build the Future."
          description="Explore essential building material categories for your construction requirements."
          aside={
            <p className="border-l-2 border-[#E87532] pl-3 text-[11px] font-medium leading-relaxed text-[#5C636B]">
              {PROVISIONAL_CATALOG_NOTE}
            </p>
          }
        />

        <div className="mt-10">
          <CategoryGrid enableSearch />
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border border-[#E5E3DE] bg-[#F7F6F2] p-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="font-[family-name:var(--font-display)] text-base font-bold text-[#20252B]">
              Need a combined quotation across multiple categories?
            </p>
            <p className="mt-1 text-sm text-[#5C636B]">
              Browse the full material directory or compile a custom multi-category quote request.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex min-h-12 shrink-0 items-center gap-2 bg-[#171B20] px-6 py-3 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#E87532]"
          >
            <span>Explore All Categories</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
