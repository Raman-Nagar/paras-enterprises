import Link from "next/link";
import { ArrowUpRight, Compass } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SafeImage } from "@/components/ui/SafeImage";
import { Reveal } from "@/components/ui/Reveal";
import { businessConfig } from "@/data/business";

export function AboutSection() {
  return (
    <section className="arch-grid-bg border-b border-[#E5E3DE] bg-[#F7F6F2] py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Asymmetric Architectural Image Composition */}
          <Reveal className="lg:col-span-6">
            <div className="relative pb-8 pr-4 sm:pr-8">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#E5E3DE] bg-[#252C33]">
                <SafeImage
                  src="/images/about-architecture.jpg"
                  alt="Structural steel frame and architectural geometry (illustrative stock photo)"
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* Architectural Callout Plate */}
              <div className="absolute right-0 bottom-0 flex max-w-[290px] items-start gap-3.5 border border-[#171B20] bg-[#171B20] p-5 text-white shadow-xl">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#E87532] text-white">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-[10px] font-bold tracking-[0.16em] text-[#E87532] uppercase">
                    Building Material Hub
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-white/80">
                    {businessConfig.tagline}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Editorial Copy & CTA */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="mb-4 inline-flex items-center gap-2.5">
              <span className="h-1.5 w-6 bg-[#E87532]" aria-hidden="true" />
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#5C636B] uppercase">
                ABOUT PARAS ENTERPRISES
              </span>
            </div>

            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#20252B] sm:text-4xl lg:text-[46px]">
              Everything Your Construction Project Needs.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#20252B]/85 sm:text-lg">
              From essential construction materials to finishing requirements, discover a convenient destination for exploring building material solutions.
            </p>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#5C636B]">
              Designed for homeowners, contractors, architects, and project buyers in {businessConfig.city}, Paras Enterprises brings structured category discovery and streamlined quotation enquiries together under one digital roof.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#E5E3DE] pt-7">
              <Link
                href="/about"
                className="inline-flex min-h-12 items-center gap-2.5 bg-[#171B20] px-6 py-3 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#E87532]"
              >
                <span>Discover Our Business</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 border-b border-[#E87532] pb-1 text-xs font-bold tracking-[0.08em] text-[#20252B] uppercase transition-colors hover:text-[#E87532]"
              >
                <span>View Complete Solutions</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#E87532]" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
