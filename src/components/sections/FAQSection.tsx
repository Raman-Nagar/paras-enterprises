import { Container } from "@/components/ui/Container";
import { faqItems } from "@/data/products";

export function FAQSection() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="border-b border-[#E5E3DE] bg-[#F7F6F2] py-20 lg:py-28"
    >
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-4 inline-flex items-center gap-2.5">
              <span className="h-1.5 w-6 bg-[#E87532]" aria-hidden="true" />
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#5C636B] uppercase">
                Enquiry Guidance
              </span>
            </div>
            <h2
              id="faq-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#20252B] sm:text-4xl lg:text-[44px]"
            >
              Frequently Asked Questions.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5C636B] sm:text-base">
              Common questions regarding material category enquiries, quotation requests, sample preview specifications, and availability.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {faqItems.map((item, idx) => (
              <details
                key={item.id}
                open={idx === 0}
                className="faq-details group border border-[#E5E3DE] bg-white"
              >
                <summary className="faq-summary flex min-h-14 cursor-pointer list-none items-center gap-3.5 px-6 py-4 text-left font-[family-name:var(--font-display)] text-base font-bold text-[#20252B] transition-colors hover:bg-[#F7F6F2]/60">
                  <span
                    aria-hidden="true"
                    className="faq-chevron inline-flex h-6 w-6 shrink-0 items-center justify-center border border-[#E5E3DE] bg-[#F7F6F2] text-xs font-bold text-[#B84D12]"
                  >
                    +
                  </span>
                  <span>{item.question}</span>
                </summary>
                <div className="faq-content border-t border-[#E5E3DE] px-6 py-5 text-sm leading-relaxed text-[#5C636B]">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
