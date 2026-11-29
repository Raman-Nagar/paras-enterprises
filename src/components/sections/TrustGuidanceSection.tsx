import Link from "next/link";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function TrustGuidanceSection() {
  return (
    <section className="border-b border-white/10 bg-[#252C33] py-16 text-white lg:py-24">
      <Container>
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-4 inline-flex items-center gap-2.5">
                <span className="h-1.5 w-6 bg-[#E87532]" aria-hidden="true" />
                <span className="text-[11px] font-bold tracking-[0.2em] text-white/65 uppercase">
                  Project Guidance
                </span>
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[42px]">
                Need help choosing the right materials?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75">
                Connect with us to discuss your construction requirements. Whether you are planning a foundation pour, selecting masonry blocks, or finalizing surface finishes, share your project scope for an organized response.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
              <Link
                href="/contact"
                className="inline-flex min-h-[52px] items-center gap-3 bg-[#E87532] px-7 py-3.5 text-xs font-bold tracking-[0.1em] text-[#171B20] uppercase transition-colors hover:bg-[#F08647]"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Talk to Our Team</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="text-xs text-white/55">
                Verified customer reviews will integrate here upon profile confirmation.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
