"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { DAILY_UPDATES, MOCK_SHOPS } from "@/data/mock-shops";
import type { DailyUpdate, Shop } from "@/types/nexlo";

interface ShopsDataContextValue {
  shops: Shop[];
  dailyUpdates: DailyUpdate[];
  loading: boolean;
  refreshShops: () => Promise<void>;
}

const ShopsDataContext = createContext<ShopsDataContextValue>({
  shops: MOCK_SHOPS,
  dailyUpdates: DAILY_UPDATES,
  loading: false,
  refreshShops: async () => undefined,
});

export function ShopsDataProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [shops, setShops] = useState<Shop[]>(MOCK_SHOPS);
  const [dailyUpdates, setDailyUpdates] =
    useState<DailyUpdate[]>(DAILY_UPDATES);
  const [loading, setLoading] = useState(true);

  const refreshShops = useCallback(async () => {
    try {
      const res = await fetch("/api/shops", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.shops) && data.shops.length > 0) {
        setShops(data.shops);
      }
      if (Array.isArray(data.updates) && data.updates.length > 0) {
        setDailyUpdates(data.updates);
      }
    } catch {
      // keep fallback state if offline
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/shops", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (Array.isArray(data.shops) && data.shops.length > 0) {
          setShops(data.shops);
        }
        if (Array.isArray(data.updates) && data.updates.length > 0) {
          setDailyUpdates(data.updates);
        }
      })
      .catch(() => undefined)
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <ShopsDataContext.Provider
      value={{ shops, dailyUpdates, loading, refreshShops }}
    >
      {children}
    </ShopsDataContext.Provider>
  );
}

export function useShopsData() {
  return useContext(ShopsDataContext);
}
