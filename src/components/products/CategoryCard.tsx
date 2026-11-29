"use client";

import Link from "next/link";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import type { MaterialCategory } from "@/types/products";
import { SafeImage } from "@/components/ui/SafeImage";
import { useQuoteBuilder } from "@/components/products/QuoteBuilderContext";

interface CategoryCardProps {
  category: MaterialCategory;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const { addItem, hasCategory, setDrawerOpen } = useQuoteBuilder();
  const inQuoteList = hasCategory(category.slug);

  return (
    <article className="group flex flex-col border border-[#E5E3DE] bg-white transition-colors duration-300 hover:border-[#171B20]/40">
      <Link
        href={`/products/${category.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#252C33]"
        aria-label={`Explore ${category.title}`}
      >
        <SafeImage
          src={category.image}
          alt={category.imageAlt}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#171B20]/70 via-[#171B20]/15 to-transparent"
          aria-hidden="true"
        />
        <span
          aria-hidden="true"
          className="absolute top-4 left-4 border border-white/20 bg-[#171B20]/85 px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] text-white uppercase"
        >
          {category.number}
        </span>
        <span className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center bg-[#E87532] text-[#171B20] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <span className="text-[10px] font-bold tracking-[0.16em] text-[#5C636B] uppercase">
            {category.group}
          </span>
          <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold tracking-[-0.02em] text-[#20252B]">
            <Link
              href={`/products/${category.slug}`}
              className="transition-colors hover:text-[#B84D12]"
            >
              {category.title}
            </Link>
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5C636B]">
            {category.description}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E5E3DE] pt-4">
          <Link
            href={`/products/${category.slug}`}
            className="inline-flex min-h-10 items-center gap-1.5 text-xs font-bold tracking-[0.08em] text-[#20252B] uppercase transition-colors hover:text-[#B84D12]"
          >
            <span>Explore Category</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#B84D12]" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => {
              if (inQuoteList) {
                setDrawerOpen(true);
              } else {
                addItem({
                  categorySlug: category.slug,
                  categoryTitle: category.title,
                  unit: category.recommendedUnits[0] || "As required"
                });
              }
            }}
            aria-label={
              inQuoteList
                ? `In Quote — ${category.title}`
                : `Add to Quote — ${category.title}`
            }
            className={`inline-flex min-h-10 items-center gap-1.5 border px-3 py-1.5 text-[11px] font-bold tracking-[0.06em] uppercase transition-colors ${
              inQuoteList
                ? "border-[#171B20] bg-[#171B20] text-white"
                : "border-[#E5E3DE] bg-[#F7F6F2] text-[#20252B] hover:border-[#171B20]"
            }`}
          >
            {inQuoteList ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#E87532]" aria-hidden="true" />
                <span>In Quote</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add to Quote</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
