"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ClipboardList,
  Copy,
  Info,
  MessageCircle,
  Plus,
  Trash2,
  X
} from "lucide-react";
import { materialCategories } from "@/data/categories";
import { useQuoteBuilder } from "@/components/products/QuoteBuilderContext";
import {
  buildWhatsAppUrl,
  formatQuoteBuilderMessage,
  isWhatsAppConfigured
} from "@/lib/whatsapp";

const UNIT_OPTIONS = [
  "As required",
  "Bags",
  "Tons",
  "Pieces",
  "Sq. ft.",
  "Cubic Feet",
  "Litres / Cans",
  "Boxes",
  "Coils / Lengths"
];

interface EnquiryBuilderProps {
  compact?: boolean;
  onProceedToForm?: () => void;
}

export function EnquiryBuilder({
  compact = false,
  onProceedToForm
}: EnquiryBuilderProps) {
  const { items, addItem, updateItem, removeItem, clearItems, setDrawerOpen } =
    useQuoteBuilder();
  const [selectedSlug, setSelectedSlug] = useState(materialCategories[0].slug);
  const [copied, setCopied] = useState(false);

  const whatsappEnabled = isWhatsAppConfigured();
  const formattedMessage = formatQuoteBuilderMessage(items);
  const whatsappUrl =
    whatsappEnabled && items.length > 0
      ? buildWhatsAppUrl(formattedMessage)
      : null;

  const handleAddCategory = () => {
    const cat = materialCategories.find((c) => c.slug === selectedSlug);
    if (!cat) return;
    addItem({
      categorySlug: cat.slug,
      categoryTitle: cat.title,
      unit: cat.recommendedUnits[0] || "As required"
    });
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div className="border border-[#E5E3DE] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E3DE] bg-[#F7F6F2] px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center bg-[#171B20] text-[#E87532]">
            <ClipboardList className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#20252B] sm:text-lg">
              Quote Enquiry Builder
            </h3>
            <p className="text-xs text-[#5C636B]">
              Compile multiple material categories with optional quantities before sending.
            </p>
          </div>
        </div>

        {items.length > 0 && (
          <button
            type="button"
            onClick={clearItems}
            className="text-xs font-semibold tracking-[0.06em] text-[#5C636B] uppercase transition-colors hover:text-[#20252B]"
          >
            Clear All ({items.length})
          </button>
        )}
      </div>

      {/* Add Category Selector */}
      <div className="border-b border-[#E5E3DE] p-5 sm:px-6">
        <label
          htmlFor={compact ? "builder-cat-compact" : "builder-cat"}
          className="mb-2 block text-xs font-bold tracking-[0.08em] text-[#20252B] uppercase"
        >
          Add a Material Category
        </label>
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <select
            id={compact ? "builder-cat-compact" : "builder-cat"}
            value={selectedSlug}
            onChange={(e) => setSelectedSlug(e.target.value)}
            className="min-h-11 flex-1 border border-[#E5E3DE] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#20252B] focus:border-[#E87532] focus:outline-none"
          >
            {materialCategories.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.number}. {cat.title}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleAddCategory}
            className="inline-flex min-h-11 items-center justify-center gap-2 bg-[#171B20] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#E87532]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Category</span>
          </button>
        </div>
      </div>

      {/* Items List */}
      <div className="p-5 sm:px-6">
        {items.length === 0 ? (
          <div className="border border-dashed border-[#E5E3DE] bg-[#F7F6F2]/60 px-5 py-8 text-center">
            <p className="text-sm font-medium text-[#20252B]">
              Your material requirement list is empty.
            </p>
            <p className="mt-1 text-xs text-[#5C636B]">
              Select a category above or click &ldquo;Add to Quote&rdquo; on any category card to build your requirement list.
            </p>
          </div>
        ) : (
          <ul className="space-y-4">
            {items.map((item, idx) => (
              <li
                key={item.id}
                className="border border-[#E5E3DE] bg-[#F7F6F2]/50 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.14em] text-[#B84D12] uppercase">
                      Item {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h4 className="font-[family-name:var(--font-display)] text-sm font-bold text-[#20252B] sm:text-base">
                      {item.categoryTitle}
                    </h4>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.categoryTitle} from quote list`}
                    className="flex h-9 w-9 items-center justify-center border border-[#E5E3DE] bg-white text-[#8C9298] transition-colors hover:border-[#20252B] hover:text-[#20252B]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor={`qty-${item.id}`}
                      className="mb-1 block text-[11px] font-semibold text-[#5C636B]"
                    >
                      Quantity (Optional)
                    </label>
                    <input
                      id={`qty-${item.id}`}
                      type="text"
                      value={item.quantity}
                      onChange={(e) =>
                        updateItem(item.id, { quantity: e.target.value })
                      }
                      placeholder="e.g. 100"
                      className="min-h-10 w-full border border-[#E5E3DE] bg-white px-3 py-2 text-sm text-[#20252B] focus:border-[#E87532] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`unit-${item.id}`}
                      className="mb-1 block text-[11px] font-semibold text-[#5C636B]"
                    >
                      Unit (Optional)
                    </label>
                    <select
                      id={`unit-${item.id}`}
                      value={item.unit}
                      onChange={(e) =>
                        updateItem(item.id, { unit: e.target.value })
                      }
                      className="min-h-10 w-full border border-[#E5E3DE] bg-white px-3 py-2 text-sm text-[#20252B] focus:border-[#E87532] focus:outline-none"
                    >
                      {UNIT_OPTIONS.map((unit) => (
                        <option key={unit} value={unit}>
                          {unit}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor={`notes-${item.id}`}
                      className="mb-1 block text-[11px] font-semibold text-[#5C636B]"
                    >
                      Notes (Optional)
                    </label>
                    <input
                      id={`notes-${item.id}`}
                      type="text"
                      value={item.notes}
                      onChange={(e) =>
                        updateItem(item.id, { notes: e.target.value })
                      }
                      placeholder="Grade, size, timeline..."
                      className="min-h-10 w-full border border-[#E5E3DE] bg-white px-3 py-2 text-sm text-[#20252B] focus:border-[#E87532] focus:outline-none"
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Action Footer */}
        {items.length > 0 && (
          <div className="mt-6 space-y-3 border-t border-[#E5E3DE] pt-5">
            {!whatsappEnabled && (
              <div className="flex items-start gap-2.5 border border-[#E5E3DE] bg-[#F7F6F2] p-3.5 text-xs leading-relaxed text-[#5C636B]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E87532]" aria-hidden="true" />
                <span>
                  <strong className="text-[#20252B]">Preview Mode:</strong> Direct WhatsApp handoff activates automatically once the verified business WhatsApp number is configured in{" "}
                  <code className="bg-white px-1 py-0.5 text-[11px]">NEXT_PUBLIC_WHATSAPP_NUMBER</code>.
                  You can copy this requirement summary or continue to the enquiry form.
                </span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 bg-[#E87532] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#D46221]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send Enquiry on WhatsApp</span>
                </a>
              )}

              {onProceedToForm ? (
                <button
                  type="button"
                  onClick={onProceedToForm}
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 bg-[#171B20] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#252C33]"
                >
                  <span>Complete Enquiry Form</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <Link
                  href="/contact#quote-form"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 bg-[#171B20] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#252C33]"
                >
                  <span>Attach to Quote Form</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}

              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex min-h-11 items-center justify-center gap-2 border border-[#E5E3DE] bg-white px-4 py-2.5 text-xs font-semibold tracking-[0.06em] text-[#20252B] uppercase transition-colors hover:border-[#171B20]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Summary</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Global Quote Builder Drawer controlled via Header / FloatingAction.
 * Uses native modal <dialog> for accessible top-layer focus trapping and Escape handling.
 */
export function QuoteBuilderDrawer() {
  const { isDrawerOpen, setDrawerOpen } = useQuoteBuilder();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isDrawerOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isDrawerOpen && dialog.open) {
      dialog.close();
    }
  }, [isDrawerOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Quote Enquiry Builder Drawer"
      className="mobile-drawer"
      onClose={() => setDrawerOpen(false)}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          setDrawerOpen(false);
        }
      }}
    >
      <div className="mobile-drawer-panel ml-auto flex h-full w-full max-w-2xl flex-col bg-[#F7F6F2] text-[#20252B] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E5E3DE] bg-white px-6 py-4">
          <div>
            <span className="text-[10px] font-bold tracking-[0.16em] text-[#E87532] uppercase">
              Material Shortlist
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#20252B]">
              Your Quotation Requirements
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close quote builder drawer"
            className="flex h-10 w-10 items-center justify-center border border-[#E5E3DE] text-[#20252B] transition-colors hover:border-[#171B20]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <EnquiryBuilder compact />
        </div>
      </div>
    </dialog>
  );
}
