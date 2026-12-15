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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-foreground">
          Saved Neighborhood Shops
        </h1>
        <p className="text-sm text-muted">
          Quickly reorder from your regular kirana, bakery, pharmacy, or
          hardware store.
        </p>
      </div>

      {savedShops.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-surface p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-orange-50 text-saffron flex items-center justify-center mx-auto">
            <Heart className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-foreground">
            No saved shops yet
          </h2>
          <p className="text-sm text-muted max-w-md mx-auto">
            Tap the heart icon on any local shop card to keep your favorite
            neighborhood stores one tap away.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald text-white text-sm font-semibold hover:bg-emerald-dark transition-colors"
          >
            <Compass className="w-4 h-4" />
            Explore Nearby Shops
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {savedShops.map((shop) => (
            <ShopCard key={shop.id} shop={shop} />
          ))}
        </div>
      )}
    </div>
  );
}
