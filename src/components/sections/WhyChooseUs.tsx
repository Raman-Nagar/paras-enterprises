import {
  ClipboardCheck,
  Compass,
  Headphones,
  Layers,
  ShieldCheck
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { valuePropositions } from "@/data/products";
import type { ValueProposition } from "@/types/business";

function renderIcon(iconName: ValueProposition["iconName"]) {
  switch (iconName) {
    case "layers":
      return <Layers className="h-5 w-5" aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className="h-5 w-5" aria-hidden="true" />;
    case "clipboard":
      return <ClipboardCheck className="h-5 w-5" aria-hidden="true" />;
    case "headphones":
      return <Headphones className="h-5 w-5" aria-hidden="true" />;
    case "compass":
      return <Compass className="h-5 w-5" aria-hidden="true" />;
  }
}

export function WhyChooseUs() {
  return (
    <section className="border-b border-[#E5E3DE] bg-[#F7F6F2] py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Value Proposition"
          title="A Better Way to Source Building Materials."
          description="Practical clarity replaces fragmented enquiries — helping homeowners, builders, and procurement teams move from requirement list to informed conversation."
        />

        <div className="mt-12 grid gap-px border border-[#E5E3DE] bg-[#E5E3DE] md:grid-cols-2 lg:grid-cols-5">
          {valuePropositions.map((item, index) => (
            <Reveal key={item.number} delay={index * 0.05} className="flex bg-white">
              <article className="group relative flex w-full flex-col justify-between p-7 transition-colors duration-200 hover:bg-[#F7F6F2]/60">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-[0.16em] text-[#5C636B]">
                      {item.number}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center border border-[#E5E3DE] bg-[#F7F6F2] text-[#B84D12] transition-colors group-hover:border-[#E87532] group-hover:bg-[#E87532] group-hover:text-[#171B20]">
                      {renderIcon(item.iconName)}
                    </span>
                  </div>

                  <h3 className="mt-7 font-[family-name:var(--font-display)] text-lg font-bold leading-snug text-[#20252B]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#5C636B]">
                    {item.description}
                  </p>
                </div>

                <span
                  className="mt-6 block h-0.5 w-8 bg-[#E87532] transition-all duration-300 group-hover:w-full"
                  aria-hidden="true"
                />
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
