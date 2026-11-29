import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { getCategoryBySlug } from "@/data/categories";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactSection } from "@/components/sections/ContactSection";
import { EnquiryBuilder } from "@/components/products/EnquiryBuilder";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Request a Quote",
  description:
    "Request a building materials quotation from Paras Enterprises in Indore. Share your material categories, project type, and approximate quantities.",
  path: "/contact",
  keywords: [
    "Building Materials Quote Indore",
    "Contact Paras Enterprises",
    "Request Construction Material Quote"
  ]
});

interface ContactPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const matchedCategory = params.category
    ? getCategoryBySlug(params.category)?.title ?? ""
    : "";

  return (
    <>
      <section className="border-b border-white/10 bg-[#171B20] py-16 text-white lg:py-20">
        <Container>
          <Breadcrumbs
            theme="dark"
            items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
          />

          <div className="mt-8 max-w-3xl">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.2em] text-[#E87532] uppercase">
              <span className="h-1.5 w-6 bg-[#E87532]" aria-hidden="true" />
              Enquiry Desk
            </span>
            <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl">
              Contact & Quotation Enquiry.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              Share your construction material requirements below or refine your multi-category Quote List before submitting.
            </p>
          </div>
        </Container>
      </section>

      <ContactSection defaultCategory={matchedCategory} />

      <section className="border-t border-[#E5E3DE] bg-white py-16 lg:py-20">
        <Container>
          <div className="mb-8 max-w-2xl">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#20252B] sm:text-3xl">
              Multi-Category Quote Builder
            </h2>
            <p className="mt-2 text-sm text-[#5C636B]">
              Items added here are automatically included when you submit the quotation form above.
            </p>
          </div>
          <EnquiryBuilder />
        </Container>
      </section>
    </>
  );
}
