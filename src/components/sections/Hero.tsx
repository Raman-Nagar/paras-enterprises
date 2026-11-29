"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Layers3 } from "lucide-react";
import { SafeImage } from "@/components/ui/SafeImage";
import { Container } from "@/components/ui/Container";
import { businessConfig } from "@/data/business";

export function Hero() {
  return (
    <section className="relative flex min-h-[620px] flex-col justify-between overflow-hidden bg-[#171B20] text-white lg:min-h-[760px]">
      {/* Architectural Background Photography */}
      <div className="absolute inset-0">
        <SafeImage
          src="/images/hero-construction.jpg"
          alt="Modern commercial concrete building under construction with exposed concrete structure and steel reinforcement"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#171B20]/95 via-[#171B20]/80 to-[#171B20]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#171B20] via-transparent to-[#171B20]/40"
          aria-hidden="true"
        />
      </div>

      {/* Main Editorial Grid */}
      <Container className="relative z-10 flex flex-1 items-center py-16 sm:py-20 lg:py-24">
        <div className="grid w-full items-end gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <div className="mb-6 inline-flex items-center gap-3 border border-white/15 bg-white/5 px-3.5 py-2 backdrop-blur-xs">
              <span className="h-2 w-2 bg-[#E87532]" aria-hidden="true" />
              <span className="text-[11px] font-bold tracking-[0.2em] text-white/90 uppercase">
                {businessConfig.businessName} · {businessConfig.city}
              </span>
            </div>

            <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[0.98] tracking-[-0.04em] text-white uppercase sm:text-6xl lg:text-[74px]">
              BUILD BETTER.
              <span className="mt-2 block text-[#E87532]">
                BUILD WITH CONFIDENCE.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Your trusted destination for complete building material solutions. Explore essential construction materials and connect with us for your next project.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="inline-flex min-h-[52px] items-center gap-3 bg-[#E87532] px-7 py-3.5 text-xs font-bold tracking-[0.1em] text-[#171B20] uppercase transition-colors hover:bg-[#F08647]"
              >
                <span>Explore Materials</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex min-h-[52px] items-center gap-3 border border-white/30 bg-[#171B20]/50 px-7 py-3.5 text-xs font-bold tracking-[0.1em] text-white uppercase transition-colors hover:border-white hover:bg-white hover:text-[#171B20]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          {/* Optional Architectural Info Panel */}
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Positioning overview"
            className="hidden border border-white/15 bg-[#171B20]/80 p-7 backdrop-blur-xs lg:col-span-4 lg:block"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-[10px] font-bold tracking-[0.18em] text-[#E87532] uppercase">
                Sourcing Architecture
              </span>
              <Layers3 className="h-4 w-4 text-[#E87532]" aria-hidden="true" />
            </div>

            <p className="mt-5 font-[family-name:var(--font-display)] text-lg font-semibold leading-snug text-white">
              {businessConfig.tagline}
            </p>

            <p className="mt-3 text-xs leading-relaxed text-white/65">
              Structured material discovery across structural core, MEP utilities, surface finishes, and protection systems — all coordinated through one enquiry channel.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
              <div>
                <span className="block text-[10px] font-bold tracking-[0.16em] text-white/45 uppercase">
                  Focus Region
                </span>
                <span className="mt-1 block text-xs font-semibold text-white">
                  {businessConfig.city}, {businessConfig.state}
                </span>
              </div>
              <div>
                <span className="block text-[10px] font-bold tracking-[0.16em] text-white/45 uppercase">
                  Coverage
                </span>
                <span className="mt-1 block text-xs font-semibold text-white">
                  Foundation to Finish
                </span>
              </div>
            </div>
          </motion.aside>
        </div>
      </Container>

      {/* Bottom Segment Information Strip */}
      <div className="relative z-10 border-t border-white/15 bg-[#171B20]/85 backdrop-blur-xs">
        <Container className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center">
          <p className="text-xs font-bold tracking-[0.2em] text-white/90 uppercase">
            Residential <span className="mx-2 text-[#E87532]">|</span> Commercial{" "}
            <span className="mx-2 text-[#E87532]">|</span> Construction Supply
          </p>
          <p className="text-[11px] font-medium tracking-[0.08em] text-white/60">
            {businessConfig.secondaryTagline}
          </p>
        </Container>
      </div>
    </section>
  );
}
