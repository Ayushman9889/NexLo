"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  MapPin,
  LocateFixed,
  Search,
  Sparkles,
  Truck,
  Clock,
  Store,
  CheckCircle2,
  X,
} from "lucide-react";
import {
  DAILY_UPDATES,
  MOCK_SHOPS,
  SHOP_CATEGORIES,
} from "@/data/mock-shops";
import { isShopOpenNow } from "@/lib/whatsapp";
import { ShopCard } from "@/components/shop-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ShopCategory } from "@/types/nexlo";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const [locationText, setLocationText] = useState("Indiranagar, Bengaluru");
  const [detecting, setDetecting] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ShopCategory>("All");
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [onlyDelivery, setOnlyDelivery] = useState(false);

  const handleDetectLocation = () => {
    if (!("geolocation" in navigator)) {
      setLocationText("Indiranagar, Bengaluru");
      return;
    }
    setDetecting(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setLocationText(
          `Near ${latitude.toFixed(3)}°, ${longitude.toFixed(3)}°`
        );
        setDetecting(false);
      },
      () => {
        setLocationText("Indiranagar, Bengaluru");
        setDetecting(false);
      },
      { timeout: 6000 }
    );
  };

  const filteredShops = useMemo(() => {
    const q = query.trim().toLowerCase();

    return MOCK_SHOPS.map((shop) => {
      const matchedProduct = q
        ? shop.products.find(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              p.category.toLowerCase().includes(q) ||
              p.keywords?.some((k) => k.toLowerCase().includes(q))
          )
        : undefined;

      const matchesQuery =
        !q ||
        shop.name.toLowerCase().includes(q) ||
        shop.category.toLowerCase().includes(q) ||
        shop.area.toLowerCase().includes(q) ||
        shop.keywords.some((k) => k.toLowerCase().includes(q)) ||
        Boolean(matchedProduct);

      return { shop, matchedProduct, matchesQuery };
    })
      .filter(({ shop, matchesQuery }) => {
        if (!matchesQuery) return false;
        if (selectedCategory !== "All" && shop.category !== selectedCategory) {
          return false;
        }
        if (
          onlyOpen &&
          !isShopOpenNow(shop.openingTime, shop.closingTime, shop.workingDays)
        ) {
          return false;
        }
        if (onlyDelivery && !shop.deliversLocally) {
          return false;
        }
        return true;
      })
      .sort((a, b) => a.shop.distanceMeters - b.shop.distanceMeters);
  }, [query, selectedCategory, onlyOpen, onlyDelivery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Hero & Search Section */}
      <section className="rounded-3xl bg-surface border border-border p-5 sm:p-8 shadow-xs">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Zero commissions · Direct WhatsApp & Call ordering
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-tight">
            Discover trusted local shops.{" "}
            <span className="text-emerald">Order on WhatsApp</span> in seconds.
          </h1>

          <p className="text-sm sm:text-base text-muted">
            Support your neighborhood kirana, bakery, pharmacy, and hardware
            stores. Check real products, see who delivers locally, or pick up in
            minutes.
          </p>
        </div>

        {/* Location + Search Bar */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-4 flex items-center gap-2 h-12 px-3.5 rounded-2xl border border-border bg-background">
            <MapPin className="w-4 h-4 text-emerald shrink-0" />
            <input
              type="text"
              value={locationText}
              onChange={(e) => setLocationText(e.target.value)}
              aria-label="Your location"
              className="w-full bg-transparent text-sm font-medium text-foreground outline-none"
            />
            <button
              type="button"
              onClick={handleDetectLocation}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emerald text-white text-xs font-semibold hover:bg-emerald-dark transition-colors shrink-0 cursor-pointer"
            >
              <LocateFixed className="w-3.5 h-3.5" />
              {detecting ? "..." : "Detect"}
            </button>
          </div>

          <div className="md:col-span-8 flex items-center gap-2 h-12 px-4 rounded-2xl border border-border bg-background focus-within:ring-2 focus-within:ring-emerald/30 focus-within:border-emerald transition-all">
            <Search className="w-4 h-4 text-muted shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Search items or shops (e.g. "milk", "cake", "paracetamol", "charger")...'
              className="w-full bg-transparent text-sm text-foreground placeholder:text-muted outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="text-muted hover:text-foreground cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-5 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {SHOP_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer",
                  active
                    ? "bg-foreground text-white shadow-xs"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Today's Fresh Stock & Local Deals */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-bold text-foreground flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-saffron" />
            Today’s Fresh Stock & Local Updates
          </h2>
          <span className="text-xs font-medium text-muted hidden sm:inline">
            Live from neighborhood shopkeepers
          </span>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
          {DAILY_UPDATES.map((update) => (
            <Link
              key={update.id}
              href={`/shop/${update.shopSlug}`}
              className="min-w-[270px] sm:min-w-[300px] rounded-2xl border border-orange-200/80 bg-gradient-to-br from-orange-50/80 to-white p-4 hover:shadow-sm transition-all shrink-0"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <Badge variant="saffron">{update.badge}</Badge>
                <span className="text-[11px] text-muted">{update.timeAgo}</span>
              </div>
              <p className="text-sm font-bold text-foreground line-clamp-2">
                {update.title}
              </p>
              <p className="text-xs font-medium text-emerald-700 mt-2">
                {update.shopName} · {update.area} →
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Nearby Shops Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-foreground">
              Nearby Local Shops ({filteredShops.length})
            </h2>
            <p className="text-xs text-muted">
              Sorted by distance from {locationText}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlyOpen((v) => !v)}
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer",
                onlyOpen
                  ? "bg-emerald-50 border-emerald text-emerald-700"
                  : "bg-surface border-border text-slate-600 hover:bg-slate-50"
              )}
            >
              <Clock className="w-3.5 h-3.5" />
              Open Now
            </button>

            <button
              type="button"
              onClick={() => setOnlyDelivery((v) => !v)}
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer",
                onlyDelivery
                  ? "bg-emerald-50 border-emerald text-emerald-700"
                  : "bg-surface border-border text-slate-600 hover:bg-slate-50"
              )}
            >
              <Truck className="w-3.5 h-3.5" />
              Delivers Locally
            </button>

            <Link
              href="/map"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-border bg-surface text-foreground hover:bg-slate-50 transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-emerald" />
              Map View
            </Link>
          </div>
        </div>

        {filteredShops.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center space-y-3">
            <Store className="w-10 h-10 text-muted mx-auto" />
            <h3 className="font-bold text-foreground">No matching shops found</h3>
            <p className="text-sm text-muted max-w-md mx-auto">
              Try clearing your filters or searching another everyday item like
              milk, bread, or charger.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setSelectedCategory("All");
                setOnlyOpen(false);
                setOnlyDelivery(false);
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredShops.map(({ shop, matchedProduct }) => (
              <ShopCard
                key={shop.id}
                shop={shop}
                matchedProductName={matchedProduct?.name}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
