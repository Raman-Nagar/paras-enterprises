import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, CheckCircle2, Layers3, MapPin } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { businessConfig } from "@/data/business";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about Paras Enterprises — a building material solutions preview concept organized around clear product discovery and requirement-based quotations.",
  path: "/about",
  keywords: ["Building Materials in Indore", "Construction Materials Supplier in Indore"]
});

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="border-b border-white/10 bg-[#171B20] py-16 text-white lg:py-24">
        <Container>
          <Breadcrumbs
            theme="dark"
            items={[{ label: "Home", href: "/" }, { label: "About Us" }]}
          />

          <div className="mt-8 grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.2em] text-[#E87532] uppercase">
                <span className="h-1.5 w-6 bg-[#E87532]" aria-hidden="true" />
                About Paras Enterprises
              </span>
              <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
                {businessConfig.positioning}.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
                {businessConfig.description}
              </p>
            </div>

            <div className="border border-white/15 bg-[#252C33]/70 p-6 lg:col-span-4">
              <span className="text-[10px] font-bold tracking-[0.16em] text-[#E87532] uppercase">
                Brand Positioning
              </span>
              <p className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                {businessConfig.tagline}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-white/70">
                Illustrative Preview · Business details awaiting confirmation.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Company Introduction & Product Sourcing Approach */}
      <section className="border-b border-[#E5E3DE] bg-[#F7F6F2] py-20 lg:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#E5E3DE] bg-[#252C33]">
                <SafeImage
                  src="/images/about-architecture.jpg"
                  alt="Structural steel construction framework (illustrative stock photo)"
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold leading-tight text-[#20252B] sm:text-4xl">
                Organized Material Sourcing From Foundation to Finishing.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#5C636B]">
                Construction builds require coordinated material decisions across every stage—from structural concrete and reinforcement steel to plumbing, electrical conduits, surface tiles, paints, and protective chemicals.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#5C636B]">
                This digital showcase presents <strong className="text-[#20252B]">{businessConfig.businessName}</strong> with a structured sourcing approach: clear sample product categories, multi-item requirement lists, and straightforward quotation requests tailored to each project&apos;s scale.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="border border-[#E5E3DE] bg-white p-5">
                  <Layers3 className="h-5 w-5 text-[#B84D12]" aria-hidden="true" />
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-base font-bold text-[#20252B]">
                    10 Sample Categories
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C636B]">
                    Structured across core structural, utility, surface finishing, and protective material groups.
                  </p>
                </div>

                <div className="border border-[#E5E3DE] bg-white p-5">
                  <CheckCircle2 className="h-5 w-5 text-[#B84D12]" aria-hidden="true" />
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-base font-bold text-[#20252B]">
                    Requirement-First Enquiries
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C636B]">
                    Built around availability on request so customers can share project scope before pricing.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/products"
                  className="inline-flex min-h-12 items-center gap-2 bg-[#171B20] px-6 py-3 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#E87532] hover:text-[#171B20]"
                >
                  <span>Explore Product Categories</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex min-h-12 items-center gap-2 border border-[#20252B]/25 bg-white px-6 py-3 text-xs font-bold tracking-[0.08em] text-[#20252B] uppercase transition-colors hover:border-[#171B20]"
                >
                  <span>View Services Overview</span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <WhyChooseUs />

      <HowItWorksSection />

      {/* Location Overview (Provisional until verified) */}
      <section className="border-b border-[#E5E3DE] bg-[#F7F6F2] py-16 lg:py-20">
        <Container>
          <div className="grid items-center gap-8 border border-[#E5E3DE] bg-white p-8 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-3 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-[#B84D12] uppercase">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Location Overview</span>
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#20252B] sm:text-3xl">
                {businessConfig.fullAddress
                  ? `${businessConfig.city}, ${businessConfig.state}`
                  : `${businessConfig.city}, ${businessConfig.state} (Provisional Reference)`}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5C636B] sm:text-base">
                {businessConfig.fullAddress
                  ? businessConfig.fullAddress
                  : `This preview references ${businessConfig.city}, ${businessConfig.state}, ${businessConfig.country} as a provisional business location. Exact street address, showroom details, and map links will be published once confirmed by the business owner.`}
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
              {businessConfig.googleMapsUrl ? (
                <a
                  href={businessConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 bg-[#171B20] px-6 py-3 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#E87532] hover:text-[#171B20]"
                >
                  <span>Open Verified Map</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center gap-2 bg-[#171B20] px-6 py-3 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#E87532] hover:text-[#171B20]"
                >
                  <span>Prepare a Quotation Enquiry</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
