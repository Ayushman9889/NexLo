"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import type { ShopCategory } from "@/types/nexlo";

interface SearchContextValue {
  query: string;
  setQuery: (q: string) => void;
  selectedCategory: ShopCategory;
  setSelectedCategory: (category: ShopCategory) => void;
  onlyOpen: boolean;
  setOnlyOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onlyDelivery: boolean;
  setOnlyDelivery: React.Dispatch<React.SetStateAction<boolean>>;
  resetFilters: () => void;
}

const SearchContext = createContext<SearchContextValue>({
  query: "",
  setQuery: () => undefined,
  selectedCategory: "All",
  setSelectedCategory: () => undefined,
  onlyOpen: false,
  setOnlyOpen: () => undefined,
  onlyDelivery: false,
  setOnlyDelivery: () => undefined,
  resetFilters: () => undefined,
});

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ShopCategory>("All");
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [onlyDelivery, setOnlyDelivery] = useState(false);

  const resetFilters = useCallback(() => {
    setQuery("");
    setSelectedCategory("All");
    setOnlyOpen(false);
    setOnlyDelivery(false);
  }, []);

  return (
    <SearchContext.Provider
      value={{
        query,
        setQuery,
        selectedCategory,
        setSelectedCategory,
        onlyOpen,
        setOnlyOpen,
        onlyDelivery,
        setOnlyDelivery,
        resetFilters,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

export function useSearchContext() {
  return useContext(SearchContext);
}
