import Link from "next/link";
import { ArrowUpRight, Layers3 } from "lucide-react";
import { Container } from "@/components/ui/Container";

export function BrandsSection() {
  return (
    <section className="border-b border-[#E5E3DE] bg-white py-16 lg:py-20">
      <Container>
        <div className="grid items-center gap-8 border border-[#E5E3DE] bg-[#F7F6F2] p-8 sm:p-10 lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-8">
            <div className="mb-3 inline-flex items-center gap-2.5">
              <span className="h-1.5 w-6 bg-[#E87532]" aria-hidden="true" />
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#5C636B] uppercase">
                Brands & Product Availability
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#20252B] sm:text-3xl">
              Enquire About Brand Options & Material Availability
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5C636B] sm:text-[15px]">
              Verified brand partnerships and manufacturer lines will be showcased here after confirmation with the business owner. If your bill of quantities specifies particular grades or brands, share your requirement directly with our team.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            <div className="inline-flex items-center gap-2 border border-[#E5E3DE] bg-white px-4 py-2 text-xs font-medium text-[#5C636B]">
              <Layers3 className="h-4 w-4 text-[#E87532]" aria-hidden="true" />
              <span>Brand list awaiting owner verification</span>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center gap-2 bg-[#171B20] px-6 py-3 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#E87532]"
            >
              <span>Check Brand Availability</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
