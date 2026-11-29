"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import type { MaterialCategory } from "@/types/products";
import { useQuoteBuilder } from "@/components/products/QuoteBuilderContext";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { businessConfig } from "@/data/business";

interface CategoryDetailActionsProps {
  category: MaterialCategory;
}

export function CategoryDetailActions({ category }: CategoryDetailActionsProps) {
  const { addItem, hasCategory, setDrawerOpen } = useQuoteBuilder();
  const [quantity, setQuantity] = useState("");
  const [unit, setUnit] = useState(category.recommendedUnits[0] || "As required");
  const [notes, setNotes] = useState("");
  const [justAdded, setJustAdded] = useState(false);

  const inQuote = hasCategory(category.slug);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addItem({
      categorySlug: category.slug,
      categoryTitle: category.title,
      quantity,
      unit,
      notes
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 2500);
  };

  const whatsappMessage = [
    `Hello ${businessConfig.businessName},`,
    `I would like to enquire about ${category.title}.`,
    quantity.trim() ? `Approximate Quantity: ${quantity.trim()} ${unit}` : "",
    notes.trim() ? `Notes: ${notes.trim()}` : ""
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="border border-[#E5E3DE] bg-white p-6 sm:p-7">
      <span className="text-[10px] font-bold tracking-[0.18em] text-[#B84D12] uppercase">
        Category Enquiry Action
      </span>
      <h2 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-[#20252B]">
        Enquire About {category.shortTitle}
      </h2>
      <p className="mt-2 text-xs leading-relaxed text-[#5C636B]">
        Add this category to your Quote List with an optional estimated quantity, or proceed directly to our quotation form.
      </p>

      <form onSubmit={handleAdd} className="mt-5 space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="detail-qty"
              className="mb-1 block text-xs font-semibold text-[#20252B]"
            >
              Quantity <span className="font-normal text-[#8C9298]">(Optional)</span>
            </label>
            <input
              id="detail-qty"
              type="text"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="e.g. 120"
              className="min-h-11 w-full border border-[#E5E3DE] bg-[#F7F6F2] px-3 py-2 text-sm text-[#20252B] focus:border-[#E87532] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="detail-unit"
              className="mb-1 block text-xs font-semibold text-[#20252B]"
            >
              Unit <span className="font-normal text-[#8C9298]">(Optional)</span>
            </label>
            <select
              id="detail-unit"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="min-h-11 w-full border border-[#E5E3DE] bg-[#F7F6F2] px-3 py-2 text-sm text-[#20252B] focus:border-[#E87532] focus:bg-white focus:outline-none"
            >
              {category.recommendedUnits.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="detail-notes"
            className="mb-1 block text-xs font-semibold text-[#20252B]"
          >
            Notes <span className="font-normal text-[#8C9298]">(Optional)</span>
          </label>
          <input
            id="detail-notes"
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Grade, size, or delivery timeline..."
            className="min-h-11 w-full border border-[#E5E3DE] bg-[#F7F6F2] px-3 py-2 text-sm text-[#20252B] focus:border-[#E87532] focus:bg-white focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[#171B20] px-5 py-3 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#E87532]"
        >
          {justAdded || inQuote ? (
            <>
              <Check className="h-4 w-4 text-[#E87532]" aria-hidden="true" />
              <span>{justAdded ? "Added to Quote List" : "Update Quote List Item"}</span>
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add to Quote List</span>
            </>
          )}
        </button>
      </form>

      <div className="mt-4 space-y-2.5 border-t border-[#E5E3DE] pt-4">
        <Link
          href={`/contact?category=${encodeURIComponent(category.slug)}`}
          className="inline-flex min-h-12 w-full items-center justify-between bg-[#E87532] px-5 py-3 text-xs font-bold tracking-[0.08em] text-[#171B20] uppercase transition-colors hover:bg-[#F08647]"
        >
          <span>Request Formal Quote</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        {inQuote && (
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex min-h-11 w-full items-center justify-center border border-[#E5E3DE] bg-[#F7F6F2] px-4 py-2.5 text-xs font-bold tracking-[0.06em] text-[#20252B] uppercase transition-colors hover:border-[#171B20]"
          >
            Review Full Quote List
          </button>
        )}

        <WhatsAppButton
          message={whatsappMessage}
          label="Enquire on WhatsApp"
          variant="outline-dark"
          size="md"
          hideWhenUnconfigured={false}
          className="w-full"
        />
      </div>
    </div>
  );
}
