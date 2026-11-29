import { businessConfig } from "@/data/business";
import type { QuoteBuilderItem } from "@/types/products";

/**
 * Validates that a configured WhatsApp number contains only digits
 * (international format without '+' symbol, 10 to 15 digits).
 */
export function getValidatedWhatsAppNumber(): string | null {
  const raw = businessConfig.whatsappNumber?.trim() ?? "";
  if (!raw) return null;
  const digitsOnly = raw.replace(/\D/g, "");
  // Must be pure digits (or only formatting around digits) and 10-15 digits long
  if (!/^\d{10,15}$/.test(digitsOnly)) {
    return null;
  }
  return digitsOnly;
}

export function isWhatsAppConfigured(): boolean {
  return getValidatedWhatsAppNumber() !== null;
}

export function buildWhatsAppUrl(message: string): string | null {
  const number = getValidatedWhatsAppNumber();
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message.trim())}`;
}

export interface EnquiryPayload {
  fullName: string;
  phone: string;
  materialCategory: string;
  projectType: string;
  requiredQuantity?: string;
  message: string;
}

export function formatEnquiryMessage(
  payload: EnquiryPayload,
  builderItems: QuoteBuilderItem[] = []
): string {
  const lines = [
    `Hello ${businessConfig.businessName},`,
    `I would like to request a building material quotation.`,
    "",
    `Name: ${payload.fullName}`,
    `Phone: ${payload.phone}`,
    `Primary Category: ${payload.materialCategory}`,
    `Project Type: ${payload.projectType}`
  ];

  if (payload.requiredQuantity?.trim()) {
    lines.push(`Required Quantity: ${payload.requiredQuantity.trim()}`);
  }

  if (builderItems.length > 0) {
    lines.push("", "Selected Material List:");
    builderItems.forEach((item, index) => {
      const qtyPart = item.quantity.trim()
        ? `${item.quantity.trim()} ${item.unit || ""}`.trim()
        : "Quantity to be discussed";
      const notePart = item.notes.trim() ? ` (${item.notes.trim()})` : "";
      lines.push(`${index + 1}. ${item.categoryTitle} — ${qtyPart}${notePart}`);
    });
  }

  if (payload.message?.trim()) {
    lines.push("", `Project Notes: ${payload.message.trim()}`);
  }

  return lines.join("\n");
}

export function formatQuoteBuilderMessage(items: QuoteBuilderItem[]): string {
  const lines = [
    `Hello ${businessConfig.businessName},`,
    `I have compiled a building material requirement list for a quotation:`,
    ""
  ];

  items.forEach((item, index) => {
    const qtyPart = item.quantity.trim()
      ? `${item.quantity.trim()} ${item.unit || ""}`.trim()
      : "Quantity to be discussed";
    const notePart = item.notes.trim() ? ` — Note: ${item.notes.trim()}` : "";
    lines.push(`${index + 1}. ${item.categoryTitle}: ${qtyPart}${notePart}`);
  });

  lines.push("", "Please share availability and quotation details.");
  return lines.join("\n");
}
