import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowUpRight,
  Building2,
  ClipboardList,
  FileSpreadsheet,
  Home,
  Layers3,
  PackageSearch
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { ApplicationsSection } from "@/components/sections/ApplicationsSection";
import { EnquiryBuilder } from "@/components/products/EnquiryBuilder";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = buildPageMetadata({
  title: "Services & Material Sourcing Solutions",
  description:
    "Explore proposed building material enquiry services including category discovery, bulk requirement enquiries, specification-based quotations, and residential or commercial supply enquiries.",
  path: "/services",
  keywords: [
    "Construction Material Categories",
    "Building Material Quotation",
    "Cement and Steel Material Enquiry"
  ]
});

const proposedServices = [
  {
    icon: ClipboardList,
    number: "01",
    title: "Construction Material Enquiries",
    description:
      "Submit structured enquiries covering core structural, MEP utility, surface finishing, and protective material categories in one place."
  },
  {
    icon: PackageSearch,
    number: "02",
    title: "Product Category Discovery",
    description:
      "Search and filter across 10 organized building material groups to shortlist suitable categories for each construction milestone."
  },
  {
    icon: Layers3,
    number: "03",
    title: "Bulk Requirement Enquiries",
    description:
      "Compile multi-category schedules with estimated quantities and units for contractor, multi-storey, or phased project procurement."
  },
  {
    icon: FileSpreadsheet,
    number: "04",
    title: "Specification-Based Quotations",
    description:
      "Include preferred grades, dimensions, or application notes in your quotation request so availability can be confirmed accurately."
  },
  {
    icon: Home,
    number: "05",
    title: "Residential Material Requirements",
    description:
      "Clear stage-by-stage material navigation tailored for independent homes, villas, duplexes, and residential renovation builds."
  },
  {
    icon: Building2,
    number: "06",
    title: "Commercial & Industrial Requirements",
    description:
      "Coordinated enquiry workflows suited for commercial offices, retail spaces, warehouses, and industrial structures."
  }
];

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-white/10 bg-[#171B20] py-16 text-white lg:py-24">
        <Container>
          <Breadcrumbs
            theme="dark"
            items={[{ label: "Home", href: "/" }, { label: "Services" }]}
          />

          <div className="mt-8 max-w-3xl">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.2em] text-[#E87532] uppercase">
              <span className="h-1.5 w-6 bg-[#E87532]" aria-hidden="true" />
              Proposed Service Scope · Illustrative Preview
            </span>
            <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              Complete Building Material Enquiry Solutions.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">
              Explore proposed enquiry and quotation workflows designed around how residential, commercial, and industrial projects plan building materials. Specific service scope and terms remain subject to owner confirmation.
            </p>
          </div>
        </Container>
      </section>

      {/* Proposed Service Areas */}
      <section className="border-b border-[#E5E3DE] bg-white py-20 lg:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.2em] text-[#5C636B] uppercase">
                <span className="h-1.5 w-6 bg-[#E87532]" aria-hidden="true" />
                Enquiry Capabilities
              </span>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold text-[#20252B] sm:text-4xl">
                Structured Support Across Every Stage of Your Requirement.
              </h2>
            </div>

            <p className="max-w-sm border-l-2 border-[#E87532] pl-4 text-xs leading-relaxed text-[#5C636B]">
              Proposed service descriptions for demonstration only. Confirm exact supply coverage and terms directly with the business owner.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {proposedServices.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.number}
                  className="flex flex-col justify-between border border-[#E5E3DE] bg-[#F7F6F2]/60 p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center bg-[#171B20] text-[#E87532]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-bold tracking-[0.14em] text-[#5C636B]">
                        {service.number}
                      </span>
                    </div>
                    <h3 className="mt-6 font-[family-name:var(--font-display)] text-xl font-bold text-[#20252B]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5C636B]">
                      {service.description}
                    </p>
                  </div>
                  <span className="mt-6 block h-0.5 w-8 bg-[#E87532]" aria-hidden="true" />
                </article>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center gap-2 bg-[#E87532] px-6 py-3 text-xs font-bold tracking-[0.08em] text-[#171B20] uppercase transition-colors hover:bg-[#F08647]"
            >
              <span>Request Project Quotation</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/products"
              className="inline-flex min-h-12 items-center gap-2 border border-[#20252B]/25 bg-white px-6 py-3 text-xs font-bold tracking-[0.08em] text-[#20252B] uppercase transition-colors hover:border-[#171B20]"
            >
              <span>Browse Sample Categories</span>
            </Link>
          </div>
        </Container>
      </section>

      <SolutionsSection />

      <ApplicationsSection />

      <section className="border-b border-[#E5E3DE] bg-white py-20">
        <Container>
          <div className="mb-8 max-w-2xl">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#20252B]">
              Compile Your Requirement List
            </h2>
            <p className="mt-2 text-sm text-[#5C636B]">
              Add material categories for each construction stage and generate a single organized quotation summary.
            </p>
          </div>
          <EnquiryBuilder />
        </Container>
      </section>

      <CTASection />
    </>
  );
}
