import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Info,
  Mail,
  MapPin,
  Phone
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { businessConfig } from "@/data/business";

interface ContactSectionProps {
  defaultCategory?: string;
}

export function ContactSection({ defaultCategory = "" }: ContactSectionProps) {
  const defaultWaMessage = `Hello ${businessConfig.businessName}, I would like to discuss material requirements for an upcoming build.`;

  return (
    <section id="contact" className="bg-[#F7F6F2] py-20 lg:py-28">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Verified Contact Information Only */}
          <div className="lg:col-span-5">
            <div className="mb-4 inline-flex items-center gap-2.5">
              <span className="h-1.5 w-6 bg-[#E87532]" aria-hidden="true" />
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#5C636B] uppercase">
                Contact & Quotation
              </span>
            </div>

            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#20252B] sm:text-4xl lg:text-[44px]">
              Tell Us What You&apos;re Building.
            </h2>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5C636B] sm:text-base">
              Share your material category, project type, and approximate requirement. Use the enquiry form or compile a multi-item quote list.
            </p>

            <div className="mt-8 space-y-4 border-t border-[#E5E3DE] pt-8">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E5E3DE] bg-white text-[#E87532]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-[10px] font-bold tracking-[0.16em] text-[#5C636B] uppercase">
                    Location
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#20252B]">
                    {businessConfig.fullAddress
                      ? businessConfig.fullAddress
                      : `${businessConfig.city}, ${businessConfig.state}, ${businessConfig.country}`}
                  </p>
                  {!businessConfig.fullAddress && (
                    <p className="mt-0.5 text-xs text-[#5C636B]">
                      Provisional city location — full street address pending verification
                    </p>
                  )}
                </div>
              </div>

              {businessConfig.phone && (
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E5E3DE] bg-white text-[#B84D12]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-[10px] font-bold tracking-[0.16em] text-[#5C636B] uppercase">
                      Phone
                    </span>
                    <a
                      href={`tel:${businessConfig.phone.replace(/\s+/g, "")}`}
                      className="mt-1 block text-sm font-semibold text-[#20252B] hover:text-[#B84D12]"
                    >
                      {businessConfig.phone}
                    </a>
                  </div>
                </div>
              )}

              {businessConfig.email && (
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E5E3DE] bg-white text-[#B84D12]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-[10px] font-bold tracking-[0.16em] text-[#5C636B] uppercase">
                      Email
                    </span>
                    <a
                      href={`mailto:${businessConfig.email}`}
                      className="mt-1 block text-sm font-semibold text-[#20252B] hover:text-[#B84D12]"
                    >
                      {businessConfig.email}
                    </a>
                  </div>
                </div>
              )}

              {businessConfig.businessHours && (
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E5E3DE] bg-white text-[#B84D12]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-[10px] font-bold tracking-[0.16em] text-[#5C636B] uppercase">
                      Business Hours
                    </span>
                    <p className="mt-1 text-sm font-semibold text-[#20252B]">
                      {businessConfig.businessHours}
                    </p>
                  </div>
                </div>
              )}

              {businessConfig.socialLinks.length > 0 && (
                <div className="pt-2">
                  <span className="mb-2 block text-[10px] font-bold tracking-[0.16em] text-[#5C636B] uppercase">
                    Social Channels
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {businessConfig.socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 border border-[#E5E3DE] bg-white px-4 py-2 text-xs font-semibold text-[#20252B] transition-colors hover:border-[#171B20] hover:text-[#B84D12]"
                      >
                        <SocialIcon platform={social.label} className="h-4 w-4 text-[#B84D12]" />
                        <span>{social.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {businessConfig.googleMapsUrl && (
                <a
                  href={businessConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 pt-2 text-xs font-bold tracking-[0.08em] text-[#E87532] uppercase hover:underline"
                >
                  <span>Open Verified Google Maps Listing</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="mt-8 space-y-4">
              <WhatsAppButton
                message={defaultWaMessage}
                label="Chat on WhatsApp"
                variant="dark"
                size="md"
                hideWhenUnconfigured
                className="w-full"
              />

              {!businessConfig.verifiedBusinessDetails && (
                <div className="border border-[#E5E3DE] bg-white p-5">
                  <div className="flex items-start gap-3">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E87532]" aria-hidden="true" />
                    <div className="text-xs leading-relaxed text-[#5C636B]">
                      <p className="font-bold text-[#20252B]">
                        Pending Business Profile Verification
                      </p>
                      <p className="mt-1">
                        Full street address, Google Maps link, and operating hours remain omitted until verified with the Paras Enterprises owner.
                      </p>
                      <Link
                        href="/products"
                        className="mt-3 inline-flex items-center gap-1 font-bold tracking-[0.06em] text-[#B84D12] uppercase hover:underline"
                      >
                        <span>Build Multi-Material Quote List</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Validated Enquiry Form */}
          <div className="lg:col-span-7">
            <EnquiryForm defaultCategory={defaultCategory} />
          </div>
        </div>
      </Container>
    </section>
  );
}
