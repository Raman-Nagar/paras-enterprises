"use client";

import { Search, X } from "lucide-react";

interface CategorySearchProps {
  query: string;
  onChange: (value: string) => void;
  resultCount: number;
}

export function CategorySearch({
  query,
  onChange,
  resultCount
}: CategorySearchProps) {
  return (
    <search className="w-full">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="relative flex items-center"
      >
        <label htmlFor="material-category-search" className="sr-only">
          Search building material categories and keywords
        </label>
        <Search
          className="pointer-events-none absolute left-4 h-4 w-4 text-[#8C9298]"
          aria-hidden="true"
        />
        <input
          id="material-category-search"
          type="search"
          name="q"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search materials (e.g. cement, TMT, AAC blocks, CPVC, tiles, waterproofing)..."
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          className="min-h-12 w-full border border-[#E5E3DE] bg-white py-3 pr-12 pl-11 text-sm text-[#20252B] placeholder:text-[#8C9298] focus:border-[#E87532] focus:outline-none"
        />
        {query.trim().length > 0 && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Clear search query"
            className="absolute right-2 flex h-9 w-9 items-center justify-center text-[#8C9298] transition-colors hover:text-[#171B20]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </form>
      <p className="sr-only" aria-live="polite">
        Showing {resultCount} material {resultCount === 1 ? "category" : "categories"}.
      </p>
    </search>
  );
}
