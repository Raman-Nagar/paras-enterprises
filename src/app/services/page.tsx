import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Building2, HardHat, Home } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { ApplicationsSection } from "@/components/sections/ApplicationsSection";
import { EnquiryBuilder } from "@/components/products/EnquiryBuilder";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = buildPageMetadata({
  title: "Complete Building Material Solutions & Services",
  description:
    "Explore complete building material solutions from foundation to finish — structured around residential, commercial, industrial, and renovation requirements.",
  path: "/services",
  keywords: [
    "Complete Building Material Solutions",
    "Construction Material Sourcing Indore"
  ]
});

const buyerGroups = [
  {
    icon: Home,
    title: "Homeowners & Individual Builders",
    description:
      "Clear stage-by-stage category navigation so families building a new home can understand what is required from foundation to finishing without confusion."
  },
  {
    icon: HardHat,
    title: "Contractors & Site Engineers",
    description:
      "Compile multi-category requirement lists with approximate quantities, units, and project notes in one structured enquiry."
  },
  {
    icon: Building2,
    title: "Commercial & Industrial Buyers",
    description:
      "Coordinate structural, utility, and protection material enquiries cleanly across multiple project milestones."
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
              Complete Solutions
            </span>
            <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              Your Construction Partner. From Foundation to Finish.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">
              Discover how Paras Enterprises organizes building material categories around the real sequence of construction — making requirement planning and quotation requests straightforward.
            </p>
          </div>
        </Container>
      </section>

      <SolutionsSection />

      {/* Who We Support */}
      <section className="border-b border-[#E5E3DE] bg-white py-20 lg:py-24">
        <Container>
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.2em] text-[#5C636B] uppercase">
              <span className="h-1.5 w-6 bg-[#E87532]" aria-hidden="true" />
              Built For Every Buyer
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold text-[#20252B] sm:text-4xl">
              Tailored Enquiry Workflows for Every Project Role.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {buyerGroups.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  className="border border-[#E5E3DE] bg-[#F7F6F2]/60 p-7"
                >
                  <span className="flex h-11 w-11 items-center justify-center bg-[#171B20] text-[#E87532]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-xl font-bold text-[#20252B]">
                    {group.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C636B]">
                    {group.description}
                  </p>
                </div>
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
          </div>
        </Container>
      </section>

      <ApplicationsSection />

      <section className="border-b border-[#E5E3DE] bg-white py-20">
        <Container>
          <div className="mb-8 max-w-2xl">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#20252B]">
              Compile Your Requirement List
            </h2>
            <p className="mt-2 text-sm text-[#5C636B]">
              Add material categories for each construction stage and generate a single organized enquiry.
            </p>
          </div>
          <EnquiryBuilder />
        </Container>
      </section>

      <CTASection />
    </>
  );
}
