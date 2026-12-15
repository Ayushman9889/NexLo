"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

interface SavedShopsContextValue {
  savedIds: string[];
  toggleSave: (shopId: string) => void;
  isSaved: (shopId: string) => boolean;
}

const SavedShopsContext = createContext<SavedShopsContextValue>({
  savedIds: [],
  toggleSave: () => undefined,
  isSaved: () => false,
});

const STORAGE_KEY = "nexlo_saved_shops_v1";

export function SavedShopsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSavedIds(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleSave = (shopId: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(shopId)
        ? prev.filter((id) => id !== shopId)
        : [...prev, shopId];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const isSaved = (shopId: string) => savedIds.includes(shopId);

  return (
    <SavedShopsContext.Provider value={{ savedIds, toggleSave, isSaved }}>
      {children}
    </SavedShopsContext.Provider>
  );
}

export function useSavedShops() {
  return useContext(SavedShopsContext);
}
