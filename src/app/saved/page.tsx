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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7 space-y-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#15803D]">
          Your Bookmarks
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111817] mt-1">
          Saved neighborhood shops
        </h1>
        <p className="text-sm text-stone-500 mt-1">
          Quickly reorder from your go-to kirana, bakery, pharmacy, or repair
          shop.
        </p>
      </div>

      {savedShops.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-stone-100 text-stone-500 flex items-center justify-center mx-auto">
            <Heart className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-[#111817]">
            No saved stores yet
          </h2>
          <p className="text-sm text-stone-500 max-w-md mx-auto">
            Tap the heart icon on any store card to keep your trusted local
            shops one tap away.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#111817] text-white text-xs font-semibold hover:bg-stone-800 transition-colors"
          >
            <Compass className="w-4 h-4" />
            Explore nearby shops
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedShops.map((shop) => (
            <ShopCard key={shop.id} shop={shop} />
          ))}
        </div>
      )}
    </div>
  );
}
