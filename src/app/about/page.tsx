import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, CheckCircle2, Clock, Layers3, ShieldAlert } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { businessConfig } from "@/data/business";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about Paras Enterprises in Indore — positioned around complete building material solutions from foundation to finish.",
  path: "/about",
  keywords: ["About Paras Enterprises", "Building Material Supplier Indore"]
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
                Complete Building Material Solutions.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
                {businessConfig.tagline} Discover a streamlined digital experience built to present essential construction material categories clearly and turn enquiries into productive project conversations.
              </p>
            </div>

            <div className="border border-white/15 bg-[#252C33]/70 p-6 lg:col-span-4">
              <span className="text-[10px] font-bold tracking-[0.16em] text-[#E87532] uppercase">
                Positioning
              </span>
              <p className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                {businessConfig.secondaryTagline}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                Provisional Region: {businessConfig.city}, {businessConfig.state}, {businessConfig.country}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Editorial Story & Positioning */}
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
                Structured Material Discovery Without Guesswork.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#5C636B]">
                Every construction build—whether an independent home, a commercial structure, or a renovation project—depends on timely clarity across structural, utility, and finishing materials.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#5C636B]">
                This digital preview positions <strong className="text-[#20252B]">{businessConfig.businessName}</strong> around an organized, reliable sourcing experience: clear category browsing, multi-item quotation building, and direct enquiry channels once official business details are confirmed.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="border border-[#E5E3DE] bg-white p-5">
                  <Layers3 className="h-5 w-5 text-[#E87532]" aria-hidden="true" />
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-base font-bold text-[#20252B]">
                    10 Core Material Categories
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C636B]">
                    Covering structural foundations, MEP systems, surface finishes, waterproofing, and hardware.
                  </p>
                </div>

                <div className="border border-[#E5E3DE] bg-white p-5">
                  <CheckCircle2 className="h-5 w-5 text-[#E87532]" aria-hidden="true" />
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-base font-bold text-[#20252B]">
                    Honest Preview Integrity
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C636B]">
                    No fabricated reviews, fake contact details, or unverified inventory claims.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/products"
                  className="inline-flex min-h-12 items-center gap-2 bg-[#171B20] px-6 py-3 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#E87532]"
                >
                  <span>Browse Material Categories</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center gap-2 border border-[#20252B]/25 bg-white px-6 py-3 text-xs font-bold tracking-[0.08em] text-[#20252B] uppercase transition-colors hover:border-[#171B20]"
                >
                  <span>Request a Quote</span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <WhyChooseUs />

      {/* Owner Launch Verification Checklist */}
      <section className="border-b border-[#E5E3DE] bg-white py-20">
        <Container>
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-[#B84D12] uppercase">
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              <span>Pre-Launch Verification Checklist</span>
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#20252B]">
              Details to Confirm Before Publishing Live
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C636B]">
              All business details are managed centrally in <code className="bg-[#F7F6F2] px-1.5 py-0.5 text-xs">src/data/business.ts</code>. Complete the confirmations below with the owner prior to production launch.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {businessConfig.verificationChecklist.map((item) => (
              <div
                key={item.id}
                className="border border-[#E5E3DE] bg-[#F7F6F2]/60 p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold tracking-[0.14em] text-[#5C636B] uppercase">
                    {item.field}
                  </span>
                  <span className="inline-flex items-center gap-1 border border-[#E87532]/30 bg-[#E87532]/15 px-2 py-0.5 text-[10px] font-bold text-[#B84D12] uppercase">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {item.status}
                  </span>
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-base font-bold text-[#20252B]">
                  {item.label}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5C636B]">
                  {item.notes}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
