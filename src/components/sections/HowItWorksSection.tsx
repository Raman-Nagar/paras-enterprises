import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { howItWorksSteps } from "@/data/products";

export function HowItWorksSection() {
  return (
    <section className="border-b border-[#E5E3DE] bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Enquiry Workflow"
          title="How Quotation Requests Work."
          description="Move from browsing material categories to a structured, requirement-based enquiry in four clear steps."
          aside={
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.08em] text-[#B84D12] uppercase transition-colors hover:text-[#171B20]"
            >
              <span>Start a Quotation Request</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {howItWorksSteps.map((step, index) => (
            <li key={step.number} className="flex">
              <Reveal delay={index * 0.06} className="flex w-full">
                <div className="flex w-full flex-col justify-between border border-[#E5E3DE] bg-[#F7F6F2]/70 p-7">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#E5E3DE] pb-4">
                      <span className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#B84D12]">
                        {step.number}
                      </span>
                      {index < howItWorksSteps.length - 1 && (
                        <ArrowRight
                          className="hidden h-4 w-4 text-[#8C9298] lg:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-bold text-[#20252B]">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#5C636B]">
                      {step.description}
                    </p>
                  </div>

                  <span className="mt-6 block h-0.5 w-8 bg-[#E87532]" aria-hidden="true" />
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
