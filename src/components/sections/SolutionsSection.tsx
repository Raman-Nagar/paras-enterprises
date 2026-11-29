import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { solutionStages } from "@/data/products";

export function SolutionsSection() {
  return (
    <section className="arch-grid-bg-dark border-b border-white/10 bg-[#171B20] py-20 text-white lg:py-28">
      <Container>
        <SectionHeading
          theme="dark"
          eyebrow="Complete Solutions"
          title="From Foundation to Finishing. We've Got You Covered."
          description="Construction happens in disciplined phases. Explore how core, utility, finishing, and protective material categories align with every stage of a build."
          aside={
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.1em] text-[#E87532] uppercase transition-colors hover:text-white"
            >
              <span>Explore Our Solutions Approach</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        {/* Horizontal Construction Lifecycle Timeline */}
        <div className="relative mt-14">
          {/* Desktop connecting axis line */}
          <div
            className="absolute top-6 right-0 left-0 hidden h-px bg-white/15 lg:block"
            aria-hidden="true"
          />

          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {solutionStages.map((stage, index) => (
              <li key={stage.number} className="flex">
                <Reveal delay={index * 0.06} className="flex w-full">
                  <div className="group flex w-full flex-col justify-between border border-white/10 bg-[#252C33]/65 p-6 transition-colors duration-300 hover:border-[#E87532]/70">
                    <div>
                      <div className="relative flex items-center justify-between">
                        <span className="inline-flex h-12 w-12 items-center justify-center border border-[#E87532]/60 bg-[#171B20] font-[family-name:var(--font-display)] text-sm font-extrabold tracking-[0.12em] text-[#E87532]">
                          {stage.number}
                        </span>
                        {index < solutionStages.length - 1 && (
                          <ArrowRight
                            className="hidden h-4 w-4 text-white/30 lg:block"
                            aria-hidden="true"
                          />
                        )}
                      </div>

                      <h3 className="mt-6 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                        {stage.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-white/70">
                        {stage.summary}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-white/10 pt-4">
                      <span className="mb-2 block text-[10px] font-bold tracking-[0.16em] text-white/45 uppercase">
                        Illustrative Categories
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {stage.categorySlugs.map((slug, idx) => (
                          <Link
                            key={slug}
                            href={`/products/${slug}`}
                            className="border border-white/15 bg-[#171B20]/70 px-2.5 py-1 text-[11px] font-medium text-white/85 transition-colors hover:border-[#E87532] hover:text-[#E87532]"
                          >
                            {stage.categories[idx]}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
