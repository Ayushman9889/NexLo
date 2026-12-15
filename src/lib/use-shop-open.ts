"use client";

import { useSyncExternalStore } from "react";
import { isShopOpenNow } from "@/lib/whatsapp";

function subscribe() {
  return () => undefined;
}

function getClientSnapshot(): boolean {
  return true;
}

function getServerSnapshot(): boolean {
  return false;
}

export function useIsShopOpen(
  openingTime: string,
  closingTime: string,
  workingDays: string[]
): boolean {
  const isClient = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  if (!isClient) return true;
  return isShopOpenNow(openingTime, closingTime, workingDays);
}
