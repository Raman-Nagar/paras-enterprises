"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { RotateCcw, SearchX } from "lucide-react";
import { materialCategories } from "@/data/categories";
import type { MaterialGroup } from "@/types/products";
import { CategoryCard } from "@/components/products/CategoryCard";
import { CategorySearch } from "@/components/products/CategorySearch";
import { CategoryFilters } from "@/components/products/CategoryFilters";

interface CategoryGridProps {
  enableSearch?: boolean;
  limit?: number;
}

export function CategoryGrid({
  enableSearch = true,
  limit
}: CategoryGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeGroup, setActiveGroup] = useState<MaterialGroup>("All");

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matches = materialCategories.filter((cat) => {
      const groupMatch = activeGroup === "All" || cat.group === activeGroup;
      if (!groupMatch) return false;
      if (!q) return true;

      const haystack = [
        cat.title,
        cat.tagline,
        cat.description,
        cat.group,
        ...cat.keywords,
        ...cat.materialExamples
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });

    return typeof limit === "number" && !q && activeGroup === "All"
      ? matches.slice(0, limit)
      : matches;
  }, [searchQuery, activeGroup, limit]);

  const resetAll = () => {
    setSearchQuery("");
    setActiveGroup("All");
  };

  return (
    <div className="space-y-6">
      {enableSearch && (
        <CategorySearch
          query={searchQuery}
          onChange={setSearchQuery}
          resultCount={filteredCategories.length}
        />
      )}

      <CategoryFilters
        activeGroup={activeGroup}
        onSelectGroup={setActiveGroup}
        totalMatching={filteredCategories.length}
      />

      {filteredCategories.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.4,
                delay: Math.min(index * 0.04, 0.24),
                ease: [0.22, 1, 0.36, 1]
              }}
              className="flex"
            >
              <CategoryCard category={category} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center border border-dashed border-[#E5E3DE] bg-white px-6 py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center bg-[#F7F6F2] text-[#E87532]">
            <SearchX className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-[#20252B]">
            No matching material categories
          </h3>
          <p className="mt-2 max-w-md text-sm text-[#5C636B]">
            No categories matched &ldquo;{searchQuery}&rdquo; under the{" "}
            <span className="font-semibold text-[#20252B]">{activeGroup}</span> filter.
            Try clearing your filters or searching a broader term like cement, steel, tiles, or pipes.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-6 inline-flex min-h-11 items-center gap-2 bg-[#171B20] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#E87532]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Search & Filters</span>
          </button>
        </div>
      )}
    </div>
  );
}
