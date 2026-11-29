import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { businessConfig } from "@/data/business";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy notice for the Paras Enterprises building materials website preview.",
  path: "/privacy-policy"
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="border-b border-white/10 bg-[#171B20] py-14 text-white">
        <Container>
          <Breadcrumbs
            theme="dark"
            items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
          />
          <h1 className="mt-6 font-[family-name:var(--font-display)] text-3xl font-extrabold sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-white/65">
            Preview website data handling notice for {businessConfig.businessName}.
          </p>
        </Container>
      </section>

      <section className="bg-[#F7F6F2] py-16">
        <Container>
          <div className="max-w-3xl space-y-6 border border-[#E5E3DE] bg-white p-8 text-sm leading-relaxed text-[#5C636B]">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#20252B]">
                1. Preview Mode Behavior
              </h2>
              <p className="mt-2">
                This website is currently configured as a static digital preview for {businessConfig.businessName}. Enquiry form entries and Quote Builder selections are processed only inside your browser session (and saved locally in your browser&apos;s storage for Quote Builder convenience). No data is transmitted to a third-party server or backend database.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#20252B]">
                2. WhatsApp Enquiry Handoff
              </h2>
              <p className="mt-2">
                When a verified WhatsApp business number is configured by the business owner, submitting an enquiry opens a pre-formatted message directly in WhatsApp so you can review and send your request on your own device.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#20252B]">
                3. Before Public Launch
              </h2>
              <p className="mt-2">
                Prior to full commercial deployment, the business owner should update this policy with their verified legal entity name, official contact email, and any applicable enquiry handling terms.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
