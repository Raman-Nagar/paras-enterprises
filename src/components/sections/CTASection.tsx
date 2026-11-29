import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { businessConfig } from "@/data/business";

export function CTASection() {
  const defaultWaMessage = `Hello ${businessConfig.businessName}, I would like to request a quotation for building materials for my construction project.`;

  return (
    <section className="relative overflow-hidden bg-[#171B20] py-24 text-white lg:py-32">
      <div className="absolute inset-0">
        <SafeImage
          src="/images/cta-construction.jpg"
          alt="Reinforced concrete columns and structural foundation site (illustrative stock photo)"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#171B20]/95 via-[#171B20]/88 to-[#171B20]/65"
          aria-hidden="true"
        />
      </div>

      <Container className="relative z-10">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2.5">
            <span className="h-1.5 w-6 bg-[#E87532]" aria-hidden="true" />
            <span className="text-[11px] font-bold tracking-[0.2em] text-white/75 uppercase">
              Start Your Material Enquiry
            </span>
          </div>

          <h2 className="font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-white uppercase sm:text-5xl lg:text-[58px]">
            LET&apos;S BUILD SOMETHING{" "}
            <span className="text-[#E87532]">STRONGER.</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80">
            Tell us what your construction project needs. Connect with Paras Enterprises to discuss your material requirements.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex min-h-[52px] items-center gap-3 bg-[#E87532] px-7 py-3.5 text-xs font-bold tracking-[0.1em] text-[#171B20] uppercase transition-colors hover:bg-[#F08647]"
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <WhatsAppButton
              message={defaultWaMessage}
              label="WhatsApp Enquiry"
              variant="outline-light"
              size="lg"
              hideWhenUnconfigured={false}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
