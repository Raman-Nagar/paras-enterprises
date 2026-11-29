"use client";

import { MATERIAL_GROUPS } from "@/data/categories";
import type { MaterialGroup } from "@/types/products";

interface CategoryFiltersProps {
  activeGroup: MaterialGroup;
  onSelectGroup: (group: MaterialGroup) => void;
  totalMatching: number;
}

export function CategoryFilters({
  activeGroup,
  onSelectGroup,
  totalMatching
}: CategoryFiltersProps) {
  return (
    <div className="flex flex-col justify-between gap-4 border-y border-[#E5E3DE] py-4 lg:flex-row lg:items-center">
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter material categories by construction group"
      >
        {MATERIAL_GROUPS.map((group) => {
          const isActive = activeGroup === group;
          return (
            <button
              key={group}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectGroup(group)}
              className={`min-h-10 border px-4 py-2 text-xs font-semibold tracking-[0.06em] uppercase transition-colors ${
                isActive
                  ? "border-[#171B20] bg-[#171B20] text-white"
                  : "border-[#E5E3DE] bg-white text-[#5C636B] hover:border-[#171B20] hover:text-[#171B20]"
              }`}
            >
              {group}
            </button>
          );
        })}
      </div>

      <p className="text-xs font-bold tracking-[0.14em] text-[#5C636B] uppercase">
        {String(totalMatching).padStart(2, "0")}{" "}
        {totalMatching === 1 ? "Category" : "Categories"}
      </p>
    </div>
  );
}
