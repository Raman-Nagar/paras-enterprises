"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, ClipboardList, MapPin, Menu } from "lucide-react";
import { primaryNavigation } from "@/data/navigation";
import { businessConfig } from "@/data/business";
import { BrandMark } from "@/components/ui/BrandMark";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { useQuoteBuilder } from "@/components/products/QuoteBuilderContext";

export function Header() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { items, isHydrated, setDrawerOpen } = useQuoteBuilder();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isTransparent = isHomePage && !scrolled;
  const quoteCount = isHydrated ? items.length : 0;

  return (
    <>
      {/* SECTION 1: Minimal Announcement / Top Bar (No unverified phone/hours) */}
      <div className="border-b border-white/10 bg-[#171B20] text-white">
        <div className="mx-auto flex min-h-9 w-full max-w-[1320px] items-center justify-between gap-4 px-5 py-1.5 sm:px-8 lg:px-12">
          <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-white/85 uppercase sm:text-[11px]">
            <span className="h-1.5 w-1.5 shrink-0 bg-[#E87532]" aria-hidden="true" />
            <span>Complete Building Material Solutions | Paras Enterprises</span>
          </p>
          <span className="hidden items-center gap-1.5 text-[10px] font-medium tracking-[0.14em] text-white/60 uppercase md:inline-flex">
            <MapPin className="h-3 w-3 text-[#E87532]" aria-hidden="true" />
            <span>
              {businessConfig.city}, {businessConfig.state}
            </span>
          </span>
        </div>
      </div>

      {/* SECTION 2: Sticky Navigation Header */}
      <header
        className={`sticky top-0 z-40 transition-colors duration-300 ${
          isTransparent
            ? "border-b border-white/15 bg-[#171B20]/85 text-white backdrop-blur-md"
            : "border-b border-[#E5E3DE] bg-[#FFFFFF]/95 text-[#20252B] shadow-[0_6px_24px_rgba(23,27,32,0.05)] backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-[74px] w-full max-w-[1320px] items-center justify-between gap-6 px-5 sm:h-20 sm:px-8 lg:px-12">
          <BrandMark variant={isTransparent ? "light" : "dark"} />

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {primaryNavigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-2 text-[13px] font-semibold tracking-[0.04em] transition-colors ${
                    isActive
                      ? isTransparent
                        ? "text-[#F79C65]"
                        : "text-[#B84D12]"
                      : isTransparent
                        ? "text-white/85 hover:text-white"
                        : "text-[#20252B]/80 hover:text-[#171B20]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[#E87532]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            {quoteCount > 0 && (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className={`inline-flex min-h-11 items-center gap-2 border px-4 py-2 text-xs font-semibold tracking-[0.06em] uppercase transition-colors ${
                  isTransparent
                    ? "border-white/25 bg-white/10 text-white hover:border-[#E87532]"
                    : "border-[#E5E3DE] bg-[#F7F6F2] text-[#20252B] hover:border-[#171B20]"
                }`}
              >
                <ClipboardList className="h-4 w-4 text-[#E87532]" aria-hidden="true" />
                <span>Quote List</span>
                <span className="bg-[#E87532] px-1.5 py-0.5 text-[10px] font-bold text-[#171B20]">
                  {quoteCount}
                </span>
              </button>
            )}

            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center gap-2 bg-[#E87532] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-[#171B20] uppercase transition-colors hover:bg-[#F08647]"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            {quoteCount > 0 && (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className={`inline-flex h-11 items-center gap-1.5 border px-3 text-xs font-bold ${
                  isTransparent
                    ? "border-white/25 bg-white/10 text-white"
                    : "border-[#E5E3DE] bg-[#F7F6F2] text-[#20252B]"
                }`}
              >
                <ClipboardList className="h-4 w-4 text-[#E87532]" aria-hidden="true" />
                <span className="sr-only">Quote list items: </span>
                <span>{quoteCount}</span>
              </button>
            )}

            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileOpen(true)}
              className={`flex h-11 w-11 items-center justify-center border transition-colors ${
                isTransparent
                  ? "border-white/25 text-white hover:border-[#E87532]"
                  : "border-[#E5E3DE] text-[#171B20] hover:border-[#171B20]"
              }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
        quoteCount={quoteCount}
        onOpenQuoteDrawer={() => setDrawerOpen(true)}
      />
    </>
  );
}
