"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode
} from "react";
import type { QuoteBuilderItem } from "@/types/products";

const STORAGE_KEY = "paras_enterprises_quote_builder_v1";
const EMPTY_ITEMS: QuoteBuilderItem[] = [];

let cachedRaw: string | null = null;
let cachedItems: QuoteBuilderItem[] = EMPTY_ITEMS;
const listeners = new Set<() => void>();

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function readStoredItems(): QuoteBuilderItem[] {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedItems;
    cachedRaw = raw;
    if (!raw) {
      cachedItems = EMPTY_ITEMS;
      return cachedItems;
    }
    const parsed = JSON.parse(raw);
    cachedItems = Array.isArray(parsed) ? parsed : EMPTY_ITEMS;
    return cachedItems;
  } catch {
    return EMPTY_ITEMS;
  }
}

function writeStoredItems(nextItems: QuoteBuilderItem[]) {
  cachedItems = nextItems;
  const serialized = JSON.stringify(nextItems);
  cachedRaw = serialized;
  try {
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota errors
  }
  notifyListeners();
}

function subscribeItems(callback: () => void) {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cachedRaw = null;
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function subscribeHydration() {
  return () => {};
}

interface AddQuoteInput {
  categorySlug: string;
  categoryTitle: string;
  quantity?: string;
  unit?: string;
  notes?: string;
}

interface QuoteBuilderContextValue {
  items: QuoteBuilderItem[];
  isHydrated: boolean;
  isDrawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addItem: (input: AddQuoteInput) => void;
  updateItem: (
    id: string,
    patch: Partial<Omit<QuoteBuilderItem, "id" | "categorySlug" | "categoryTitle">>
  ) => void;
  removeItem: (id: string) => void;
  clearItems: () => void;
  hasCategory: (slug: string) => boolean;
}

const QuoteBuilderContext = createContext<QuoteBuilderContextValue | null>(null);

export function QuoteBuilderProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(
    subscribeItems,
    readStoredItems,
    () => EMPTY_ITEMS
  );
  const isHydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  const addItem = useCallback((input: AddQuoteInput) => {
    const prev = readStoredItems();
    const existingIndex = prev.findIndex(
      (item) => item.categorySlug === input.categorySlug
    );
    if (existingIndex !== -1) {
      const updated = [...prev];
      const current = updated[existingIndex];
      updated[existingIndex] = {
        ...current,
        quantity: input.quantity ?? current.quantity,
        unit: input.unit ?? current.unit,
        notes: input.notes ?? current.notes
      };
      writeStoredItems(updated);
      return;
    }

    writeStoredItems([
      ...prev,
      {
        id: `${input.categorySlug}-${Date.now()}`,
        categorySlug: input.categorySlug,
        categoryTitle: input.categoryTitle,
        quantity: input.quantity ?? "",
        unit: input.unit ?? "As required",
        notes: input.notes ?? ""
      }
    ]);
  }, []);

  const updateItem = useCallback(
    (
      id: string,
      patch: Partial<Omit<QuoteBuilderItem, "id" | "categorySlug" | "categoryTitle">>
    ) => {
      const prev = readStoredItems();
      writeStoredItems(
        prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
      );
    },
    []
  );

  const removeItem = useCallback((id: string) => {
    const prev = readStoredItems();
    writeStoredItems(prev.filter((item) => item.id !== id));
  }, []);

  const clearItems = useCallback(() => {
    writeStoredItems(EMPTY_ITEMS);
  }, []);

  const hasCategory = useCallback(
    (slug: string) => items.some((item) => item.categorySlug === slug),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      isHydrated,
      isDrawerOpen,
      setDrawerOpen,
      addItem,
      updateItem,
      removeItem,
      clearItems,
      hasCategory
    }),
    [items, isHydrated, isDrawerOpen, addItem, updateItem, removeItem, clearItems, hasCategory]
  );

  return (
    <QuoteBuilderContext.Provider value={value}>
      {children}
    </QuoteBuilderContext.Provider>
  );
}

export function useQuoteBuilder() {
  const ctx = useContext(QuoteBuilderContext);
  if (!ctx) {
    throw new Error("useQuoteBuilder must be used within QuoteBuilderProvider");
  }
  return ctx;
}
