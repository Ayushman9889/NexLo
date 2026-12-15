"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";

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
const EMPTY_IDS: string[] = [];
const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedParsed: string[] = EMPTY_IDS;

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_IDS;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed) ? parsed : EMPTY_IDS;
    return cachedParsed;
  } catch {
    return EMPTY_IDS;
  }
}

function getServerSnapshot(): string[] {
  return EMPTY_IDS;
}

export function SavedShopsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const savedIds = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const toggleSave = (shopId: string) => {
    const current = getSnapshot();
    const next = current.includes(shopId)
      ? current.filter((id) => id !== shopId)
      : [...current, shopId];
    try {
      const raw = JSON.stringify(next);
      localStorage.setItem(STORAGE_KEY, raw);
      cachedRaw = raw;
      cachedParsed = next;
    } catch {
      // ignore storage errors
    }
    listeners.forEach((l) => l());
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
