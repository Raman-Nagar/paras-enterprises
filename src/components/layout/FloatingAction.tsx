"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList, FileText, MessageCircle } from "lucide-react";
import { useQuoteBuilder } from "@/components/products/QuoteBuilderContext";
import {
  buildWhatsAppUrl,
  formatQuoteBuilderMessage,
  isWhatsAppConfigured
} from "@/lib/whatsapp";
import { businessConfig } from "@/data/business";

export function FloatingAction() {
  const pathname = usePathname();
  const { items, isHydrated, setDrawerOpen } = useQuoteBuilder();
  const whatsappEnabled = isWhatsAppConfigured();
  const quoteCount = isHydrated ? items.length : 0;

  const quickWhatsAppHref = whatsappEnabled
    ? buildWhatsAppUrl(
        items.length > 0
          ? formatQuoteBuilderMessage(items)
          : `Hello ${businessConfig.businessName}, I would like to enquire about building materials for an upcoming construction project.`
      )
    : null;

  const isContactPage = pathname === "/contact";
  const showMobileGetQuote = !whatsappEnabled && !isContactPage;

  if (quoteCount === 0 && !whatsappEnabled && isContactPage) {
    return null;
  }

  return (
    <div
      className={`fixed right-4 bottom-4 z-30 flex items-center gap-2 sm:right-6 sm:bottom-6 ${
        quoteCount === 0 && !whatsappEnabled && showMobileGetQuote ? "md:hidden" : ""
      }`}
    >
      {quoteCount > 0 && (
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="inline-flex min-h-12 items-center gap-2 border border-white/15 bg-[#171B20] px-4 py-2.5 text-xs font-bold tracking-[0.06em] text-white uppercase shadow-xl transition-colors hover:border-[#E87532]"
        >
          <ClipboardList className="h-4 w-4 text-[#E87532]" aria-hidden="true" />
          <span>Quote List</span>
          <span className="bg-[#E87532] px-1.5 py-0.5 text-[10px] font-extrabold text-[#171B20]">
            {quoteCount}
          </span>
        </button>
      )}

      {whatsappEnabled && quickWhatsAppHref ? (
        <a
          href={quickWhatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center gap-2 bg-[#E87532] px-4 py-2.5 text-xs font-bold tracking-[0.06em] text-[#171B20] uppercase shadow-xl transition-colors hover:bg-[#F08647]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      ) : (
        showMobileGetQuote && (
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center gap-2 bg-[#E87532] px-4 py-2.5 text-xs font-bold tracking-[0.06em] text-[#171B20] uppercase shadow-xl transition-colors hover:bg-[#F08647] md:hidden"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Get Quote</span>
          </Link>
        )
      )}
    </div>
  );
}
