"use client";

import React from "react";
import Link from "next/link";
import { Heart, Compass } from "lucide-react";
import { MOCK_SHOPS } from "@/data/mock-shops";
import { useSavedShops } from "@/components/saved-shops-context";
import { ShopCard } from "@/components/shop-card";

export default function SavedShopsPage() {
  const { savedIds } = useSavedShops();
  const savedShops = MOCK_SHOPS.filter((shop) => savedIds.includes(shop.id));

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7 space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-zinc-900">
          Saved neighborhood stores
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">
          Keep your everyday kirana, bakery, pharmacy, and hardware stores one
          tap away.
        </p>
      </div>

      {savedShops.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-[#F7F7F5] p-12 text-center space-y-3.5">
          <div className="w-11 h-11 rounded-2xl bg-white border border-zinc-200 text-zinc-500 flex items-center justify-center mx-auto">
            <Heart className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold text-zinc-900">
            No saved stores yet
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 max-w-md mx-auto">
            Tap the heart icon on any store photo to bookmark it here for quick
            WhatsApp reorders.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 h-10 rounded-full bg-zinc-900 text-white text-xs font-semibold hover:bg-zinc-800 transition-colors"
          >
            <Compass className="w-4 h-4" />
            Explore nearby stores
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-7">
          {savedShops.map((shop) => (
            <ShopCard key={shop.id} shop={shop} />
          ))}
        </div>
      )}
    </div>
  );
}
