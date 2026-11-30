import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone, ShieldAlert } from "lucide-react";
import { businessConfig } from "@/data/business";
import { materialCategories } from "@/data/categories";
import { footerNavigation } from "@/data/navigation";
import { BrandMark } from "@/components/ui/BrandMark";
import { Container } from "@/components/ui/Container";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#171B20] text-white">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand & Positioning */}
          <div className="lg:col-span-4">
            <BrandMark variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              {businessConfig.tagline} {businessConfig.description}
            </p>
            <p className="mt-4 text-xs font-semibold tracking-[0.14em] text-[#E87532] uppercase">
              {businessConfig.secondaryTagline}
            </p>

            <div className="mt-6 border border-white/10 bg-[#252C33]/60 p-4 text-xs leading-relaxed text-white/65">
              <div className="mb-1.5 flex items-center gap-2 font-semibold text-white/90">
                <ShieldAlert className="h-3.5 w-3.5 text-[#E87532]" aria-hidden="true" />
                <span>Preview Verification Notice</span>
              </div>
              <p>{businessConfig.previewNotice}</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold tracking-[0.18em] text-white/50 uppercase">
              Navigation
            </h2>
            <ul className="mt-5 space-y-3">
              {footerNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-sm text-white/80 transition-colors hover:text-[#E87532]"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Material Categories */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold tracking-[0.18em] text-white/50 uppercase">
              Material Categories
            </h2>
            <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {materialCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products/${cat.slug}`}
                    className="text-sm text-white/75 transition-colors hover:text-[#E87532]"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Details Only */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold tracking-[0.18em] text-white/50 uppercase">
              Location & Contact
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E87532]" aria-hidden="true" />
                <span>
                  {businessConfig.fullAddress ? (
                    businessConfig.fullAddress
                  ) : (
                    <>
                      {businessConfig.city}, {businessConfig.state}, {businessConfig.country}
                      <span className="mt-1 block text-xs text-white/70">
                        Full street address pending owner verification
                      </span>
                    </>
                  )}
                </span>
              </li>

              {businessConfig.phone && (
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#E87532]" aria-hidden="true" />
                  <a
                    href={`tel:${businessConfig.phone.replace(/\s+/g, "")}`}
                    className="hover:text-white"
                  >
                    {businessConfig.phone}
                  </a>
                </li>
              )}

              {businessConfig.email && (
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#E87532]" aria-hidden="true" />
                  <a href={`mailto:${businessConfig.email}`} className="hover:text-white">
                    {businessConfig.email}
                  </a>
                </li>
              )}

              {businessConfig.businessHours && (
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#E87532]" aria-hidden="true" />
                  <span>{businessConfig.businessHours}</span>
                </li>
              )}

              {businessConfig.googleMapsUrl && (
                <li>
                  <a
                    href={businessConfig.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-[#E87532] uppercase hover:underline"
                  >
                    <span>View on Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              )}
            </ul>

            {businessConfig.socialLinks.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {businessConfig.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 border border-white/15 px-3.5 py-2 text-xs font-medium text-white/85 transition-colors hover:border-[#E87532] hover:text-[#E87532]"
                  >
                    <SocialIcon platform={social.label} className="h-4 w-4 text-[#E87532]" />
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            )}

            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center gap-2 border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:border-[#E87532] hover:bg-[#E87532] hover:text-[#171B20]"
              >
                <span>Open Quote Enquiry</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10 bg-[#121519]">
        <Container className="flex flex-col justify-between gap-3 py-5 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {businessConfig.businessName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <span>
              {businessConfig.city}, {businessConfig.state}
            </span>
          </div>
        </Container>
      </div>
    </footer>
  );
}
