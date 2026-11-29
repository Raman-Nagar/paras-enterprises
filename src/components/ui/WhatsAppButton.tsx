"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, isWhatsAppConfigured } from "@/lib/whatsapp";

interface WhatsAppButtonProps {
  message: string;
  label?: string;
  variant?: "primary" | "outline-light" | "outline-dark" | "dark";
  size?: "sm" | "md" | "lg";
  hideWhenUnconfigured?: boolean;
  className?: string;
}

const styles = {
  primary:
    "bg-[#E87532] text-[#171B20] border border-[#E87532] hover:bg-[#F08647] hover:border-[#F08647]",
  dark:
    "bg-[#171B20] text-white border border-[#171B20] hover:bg-[#252C33]",
  "outline-light":
    "bg-transparent text-white border border-white/30 hover:border-white hover:bg-white/10",
  "outline-dark":
    "bg-transparent text-[#20252B] border border-[#20252B]/25 hover:border-[#171B20] hover:bg-[#171B20] hover:text-white"
};

const sizes = {
  sm: "min-h-10 px-4 py-2 text-xs",
  md: "min-h-12 px-6 py-3 text-xs sm:text-[13px]",
  lg: "min-h-[52px] px-7 py-3.5 text-xs sm:text-sm"
};

export function WhatsAppButton({
  message,
  label = "WhatsApp Enquiry",
  variant = "outline-light",
  size = "md",
  hideWhenUnconfigured = true,
  className = ""
}: WhatsAppButtonProps) {
  const configured = isWhatsAppConfigured();
  const href = configured ? buildWhatsAppUrl(message) : null;

  if (!configured || !href) {
    if (hideWhenUnconfigured) return null;

    return (
      <span
        className={`inline-flex items-center justify-center gap-2.5 border border-[#E5E3DE] bg-[#F7F6F2] px-5 py-3 text-xs font-semibold tracking-[0.06em] text-[#5C636B] uppercase ${className}`}
        aria-disabled="true"
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        WhatsApp available after number verification
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 font-semibold tracking-[0.08em] uppercase transition-colors duration-200 ${styles[variant]} ${sizes[size]} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
