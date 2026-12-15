"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Truck,
  Clock,
  Store,
  ArrowRight,
  Plus,
  ShoppingBag,
  Croissant,
  Pill,
  Apple,
  Smartphone,
  Wrench,
  LayoutGrid,
} from "lucide-react";
import { SHOP_CATEGORIES } from "@/data/mock-shops";
import { isShopOpenNow } from "@/lib/whatsapp";
import { ShopCard } from "@/components/shop-card";
import { useShopsData } from "@/components/shops-data-context";
import { useLocationContext } from "@/components/location-context";
import { useSearchContext } from "@/components/search-context";
import { Button } from "@/components/ui/button";
import type { ShopCategory } from "@/types/nexlo";
import { cn } from "@/lib/utils";

const CATEGORY_META: Record<
  ShopCategory,
  {
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    tint: string;
  }
> = {
  All: {
    label: "All",
    icon: LayoutGrid,
    tint: "bg-[#F3F2ED] text-[#121714]",
  },
  "Kirana & Grocery": {
    label: "Kirana",
    icon: ShoppingBag,
    tint: "bg-emerald-50 text-emerald-700",
  },
  "Bakery & Sweets": {
    label: "Bakery",
    icon: Croissant,
    tint: "bg-orange-50 text-orange-700",
  },
  Pharmacy: {
    label: "Pharmacy",
    icon: Pill,
    tint: "bg-sky-50 text-sky-700",
  },
  "Fruits & Veg": {
    label: "Produce",
    icon: Apple,
    tint: "bg-lime-50 text-lime-700",
  },
  "Electronics & Repair": {
    label: "Electronics",
    icon: Smartphone,
    tint: "bg-indigo-50 text-indigo-700",
  },
  Hardware: {
    label: "Hardware",
    icon: Wrench,
    tint: "bg-amber-50 text-amber-700",
  },
};

const QUICK_CHIPS = ["Milk", "Samosa", "Mango", "Paracetamol", "Charger"];

const UNIQUE_FEATURED_ITEMS = [
  { shopSlug: "gupta-super-kirana", matchName: "Milk" },
  { shopSlug: "sharma-fresh-bakery", matchName: "Multigrain" },
  { shopSlug: "sharma-fresh-bakery", matchName: "Cake" },
  { shopSlug: "gupta-super-kirana", matchName: "Atta" },
  { shopSlug: "kisan-mart-fruits-veg", matchName: "Alphonso" },
  { shopSlug: "arogya-care-pharmacy", matchName: "Dolo" },
];

const SHOP_THUMBS: Record<string, string> = {
  "sharma-fresh-bakery": "/images/shop-bakery.jpg",
  "kisan-mart-fruits-veg": "/images/shop-produce.jpg",
  "gupta-super-kirana": "/images/shop-kirana.jpg",
  "arogya-care-pharmacy": "/images/shop-pharmacy.jpg",
};

export default function HomePage() {
  const { shops, dailyUpdates } = useShopsData();
  const { locationText } = useLocationContext();
  const { query, setQuery } = useSearchContext();
  const [selectedCategory, setSelectedCategory] = useState<ShopCategory>("All");
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [onlyDelivery, setOnlyDelivery] = useState(false);

  const featuredItems = useMemo(() => {
    return UNIQUE_FEATURED_ITEMS.map(({ shopSlug, matchName }) => {
      const shop = shops.find((s) => s.slug === shopSlug);
      const product =
        shop?.products.find((p) =>
          p.name.toLowerCase().includes(matchName.toLowerCase())
        ) ?? shop?.products[0];
      return shop && product ? { shop, product } : null;
    }).filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [shops]);

  const filteredShops = useMemo(() => {
    const q = query.trim().toLowerCase();

    return shops.map((shop) => {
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
  }, [shops, query, selectedCategory, onlyOpen, onlyDelivery]);

  const showShelves =
    !query.trim() &&
    selectedCategory === "All" &&
    !onlyOpen &&
    !onlyDelivery;

  return (
    <div className="space-y-6 sm:space-y-8 pb-6">
      {/* Editorial Hero Band */}
      {showShelves && (
        <section className="border-b border-black/[0.07] bg-gradient-to-br from-[#EEF3EC] via-[#FAFAF7] to-[#FCF3E8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-3 sm:space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.08] text-[11px] font-semibold text-[#15803D] shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" />
                {shops.length} verified shops in {locationText.split(",")[0]}
              </div>

              <h1 className="text-[24px] sm:text-4xl lg:text-[44px] font-extrabold text-[#121714] leading-[1.12] tracking-[-0.03em]">
                Shop direct from local stores around you.
              </h1>

              <p className="text-[13px] sm:text-base text-[#4A504C] max-w-xl leading-relaxed">
                Skip 5-minute app fees and inflated markups. Browse real
                neighborhood stock and order directly via WhatsApp or call.
              </p>

              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-0.5">
                <span className="text-[11px] font-semibold text-[#656B67] shrink-0 mr-1">
                  Popular:
                </span>
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setQuery(chip)}
                    className="px-3 py-1 rounded-full bg-white border border-black/[0.09] text-xs font-medium text-[#121714] hover:border-[#15803D] hover:text-[#15803D] transition-colors cursor-pointer shrink-0 shadow-2xs"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            {/* Desktop Showcase Frame */}
            <div className="hidden lg:block lg:col-span-5">
              <div className="rounded-[20px] overflow-hidden card-surface relative aspect-[16/10]">
                <img
                  src="/images/hero-market.jpg"
                  alt="Local neighborhood storefronts"
                  className="w-full h-full object-cover"
                />
                <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/[0.06] rounded-[20px]" />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/50 to-transparent text-white flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold">
                      Direct WhatsApp & Store Pickup
                    </p>
                    <p className="text-[11px] text-white/85">
                      0% commission · Pay shopkeeper directly
                    </p>
                  </div>
                  <a
                    href="#nearby-stores"
                    className="px-3.5 py-1.5 rounded-lg bg-white text-[#121714] text-xs font-bold shrink-0 hover:bg-zinc-100 transition-colors shadow-xs"
                  >
                    Explore
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7 sm:space-y-9">
        {/* Category Tile Strip */}
        <section aria-label="Shop categories">
          <div className="flex items-start gap-3 sm:gap-5 overflow-x-auto no-scrollbar py-1">
            {SHOP_CATEGORIES.map((category) => {
              const meta = CATEGORY_META[category];
              const Icon = meta.icon;
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer group min-w-[62px]"
                >
                  <div
                    className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center transition-all",
                      active
                        ? "bg-[#121714] text-white shadow-sm scale-[1.04]"
                        : cn(
                            meta.tint,
                            "ring-1 ring-inset ring-black/[0.06] group-hover:scale-[1.04]"
                          )
                    )}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={cn(
                      "text-[11px] font-medium whitespace-nowrap transition-colors",
                      active
                        ? "font-bold text-[#121714]"
                        : "text-[#656B67] group-hover:text-[#121714]"
                    )}
                  >
                    {meta.label}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Fresh Stock Shelf */}
        {showShelves && (
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base sm:text-lg font-extrabold text-[#121714]">
                Today’s fresh counter updates
              </h2>
              <Link
                href="/map"
                className="text-xs font-semibold text-[#15803D] hover:underline inline-flex items-center gap-1 shrink-0"
              >
                Map <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="flex lg:grid lg:grid-cols-4 gap-3 overflow-x-auto no-scrollbar pb-1">
              {dailyUpdates.map((update) => (
                <Link
                  key={update.id}
                  href={`/shop/${update.shopSlug}`}
                  className="w-[264px] sm:w-[280px] lg:w-auto shrink-0 rounded-2xl card-surface p-3 flex items-center gap-3 group"
                >
                  <img
                    src={SHOP_THUMBS[update.shopSlug] ?? "/images/shop-kirana.jpg"}
                    alt={update.shopName}
                    className="w-12 h-12 rounded-xl object-cover shrink-0 ring-1 ring-black/[0.06]"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="px-1.5 py-0.5 rounded bg-orange-50 text-[10px] font-bold uppercase tracking-wider text-orange-700 truncate">
                        {update.badge}
                      </span>
                      <span className="text-[10px] text-zinc-400 tabular-nums shrink-0">
                        {update.timeAgo}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#121714] line-clamp-1 mt-1 group-hover:text-[#15803D] transition-colors">
                      {update.title}
                    </p>
                    <p className="text-[11px] text-[#656B67] truncate mt-0.5">
                      {update.shopName}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Unique Product Essentials Shelf */}
        {showShelves && (
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-extrabold text-[#121714]">
              Available in nearby stores
            </h2>

            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
              {featuredItems.map(({ shop, product }) => (
                <Link
                  key={product.id}
                  href={`/shop/${shop.slug}`}
                  className="w-[162px] sm:w-[184px] shrink-0 rounded-2xl card-surface p-3 flex flex-col justify-between gap-2.5 group"
                >
                  <div>
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-zinc-100 mb-2 ring-1 ring-black/[0.05]">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {product.isFreshToday && (
                        <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-orange-600 text-white text-[9px] font-bold shadow-2xs">
                          Fresh
                        </span>
                      )}
                    </div>
                    <h3 className="text-xs font-bold text-[#121714] line-clamp-2 leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-[11px] text-[#656B67] mt-0.5">
                      {product.unit}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-black/[0.05]">
                    <div className="min-w-0 pr-1">
                      <span className="text-[15px] font-extrabold text-[#121714] tabular-nums">
                        ₹{product.price}
                      </span>
                      <p className="text-[10px] text-[#656B67] truncate">
                        {shop.name}
                      </p>
                    </div>
                    <span className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200/70 text-[#15803D] group-hover:bg-[#15803D] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <Plus className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Nearby Stores Grid */}
        <section id="nearby-stores" className="space-y-4 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg sm:text-2xl font-extrabold text-[#121714] tabular-nums">
                {selectedCategory === "All"
                  ? `Stores near ${locationText.split(",")[0]}`
                  : selectedCategory}{" "}
                <span className="text-[#656B67] font-semibold text-sm sm:text-base">
                  ({filteredShops.length})
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => setOnlyOpen((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3.5 h-8 rounded-full text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap shrink-0",
                  onlyOpen
                    ? "bg-[#121714] border-[#121714] text-white"
                    : "bg-white border-black/[0.1] text-[#121714] hover:border-black/25"
                )}
              >
                <Clock className="w-3.5 h-3.5" />
                Open now
              </button>

              <button
                type="button"
                onClick={() => setOnlyDelivery((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3.5 h-8 rounded-full text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap shrink-0",
                  onlyDelivery
                    ? "bg-[#121714] border-[#121714] text-white"
                    : "bg-white border-black/[0.1] text-[#121714] hover:border-black/25"
                )}
              >
                <Truck className="w-3.5 h-3.5" />
                Home delivery
              </button>

              <Link
                href="/map"
                className="inline-flex items-center gap-1.5 px-3.5 h-8 rounded-full text-xs font-semibold border border-black/[0.1] bg-white text-[#121714] hover:border-black/25 transition-colors whitespace-nowrap shrink-0"
              >
                <MapPin className="w-3.5 h-3.5 text-[#15803D]" />
                Map
              </Link>
            </div>
          </div>

          {filteredShops.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-black/15 bg-white p-10 text-center space-y-3">
              <Store className="w-9 h-9 text-zinc-400 mx-auto" />
              <h3 className="font-bold text-base text-[#121714]">
                No matching shops found
              </h3>
              <p className="text-xs sm:text-sm text-[#656B67] max-w-md mx-auto">
                Try clearing your filters or searching everyday items like milk,
                samosa, paracetamol, or charger.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("All");
                  setOnlyOpen(false);
                  setOnlyDelivery(false);
                }}
              >
                Reset filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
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

        {/* Partner Invitation Strip */}
        <section className="rounded-2xl card-surface p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-l-4 border-l-[#15803D]">
          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-extrabold text-[#121714]">
              Own a neighborhood shop?
            </h2>
            <p className="text-xs sm:text-sm text-[#4A504C]">
              Put your catalog online in 2 minutes, print a counter QR code, and
              receive WhatsApp orders with 0% commission.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:flex items-center gap-2.5 shrink-0">
            <Link
              href="/partner/register"
              className="inline-flex items-center justify-center gap-1.5 px-4 h-10 rounded-xl bg-[#15803D] text-white text-xs font-semibold hover:bg-[#14532D] transition-colors"
            >
              List your shop
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/partner"
              className="inline-flex items-center justify-center px-4 h-10 rounded-xl border border-black/[0.1] bg-[#FAFAF7] text-[#121714] text-xs font-semibold hover:bg-[#F3F2ED] transition-colors"
            >
              Learn more
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
