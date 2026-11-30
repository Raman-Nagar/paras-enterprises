import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { businessConfig } from "@/data/business";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Accurate data-handling and browser-storage notice for the Paras Enterprises static website preview.",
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
          <p className="mt-2 text-sm text-white/70">
            Data handling and preview-mode transparency for {businessConfig.businessName}.
          </p>
        </Container>
      </section>

      <section className="bg-[#F7F6F2] py-16">
        <Container>
          <div className="max-w-3xl space-y-7 border border-[#E5E3DE] bg-white p-8 text-sm leading-relaxed text-[#5C636B]">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#20252B]">
                1. Browser-Side Quote Builder Storage
              </h2>
              <p className="mt-2">
                When you add material categories, quantities, units, or notes to the Quote Enquiry Builder, those items are saved locally in your own browser using <code className="bg-[#F7F6F2] px-1.5 py-0.5 text-xs">localStorage</code> so your shortlist stays intact while you browse pages. You can clear those items at any time using the &ldquo;Clear All&rdquo; button in the Quote Builder.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#20252B]">
                2. Enquiry Details Are Not Transmitted in Preview Mode
              </h2>
              <p className="mt-2">
                This website runs as a static client preview with no backend database or form-submission server. Information entered in the Quotation Request form is validated and formatted strictly inside your browser to generate a copyable summary. No customer data is stored on or transmitted to a server by this website.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#20252B]">
                3. Third-Party Services & Optional WhatsApp Handoff
              </h2>
              <p className="mt-2">
                If the business owner configures a verified WhatsApp number (<code className="bg-[#F7F6F2] px-1.5 py-0.5 text-xs">NEXT_PUBLIC_WHATSAPP_NUMBER</code>), submitting a valid enquiry constructs a standard <code className="bg-[#F7F6F2] px-1.5 py-0.5 text-xs">wa.me</code> link on your device so you can choose whether to send that message via WhatsApp. Aside from optional user-initiated WhatsApp handoff when configured, no external third-party APIs receive your enquiry inputs. Website fonts are self-hosted via Next.js font optimization.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#20252B]">
                4. Analytics & Tracking
              </h2>
              <p className="mt-2">
                No third-party analytics, advertising pixels, behavioral tracking scripts, or marketing cookies are installed on this website.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
