"use client";

import React from "react";
import Link from "next/link";
import { Heart, Compass } from "lucide-react";
import { useShopsData } from "@/components/shops-data-context";
import { useSavedShops } from "@/components/saved-shops-context";
import { ShopCard } from "@/components/shop-card";

export default function SavedShopsPage() {
  const { shops } = useShopsData();
  const { savedIds } = useSavedShops();
  const savedShops = shops.filter((shop) => savedIds.includes(shop.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7 space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-[#121714]">
          Saved neighborhood stores
        </h1>
        <p className="text-xs sm:text-sm text-[#656B67] mt-0.5">
          Keep your everyday kirana, bakery, pharmacy, and hardware stores one
          tap away.
        </p>
      </div>

      {savedShops.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D6D3CB] bg-white p-12 text-center space-y-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#F3F2ED] text-[#656B67] flex items-center justify-center mx-auto">
            <Heart className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold text-[#121714]">
            No saved stores yet
          </h2>
          <p className="text-xs sm:text-sm text-[#656B67] max-w-md mx-auto">
            Tap the heart icon on any store card to bookmark it here for quick
            WhatsApp reorders.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 h-10 rounded-full bg-[#121714] text-white text-xs font-semibold hover:bg-zinc-800 transition-colors"
          >
            <Compass className="w-4 h-4" />
            Explore nearby stores
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {savedShops.map((shop) => (
            <ShopCard key={shop.id} shop={shop} />
          ))}
        </div>
      )}
    </div>
  );
}
