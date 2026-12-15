"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  LocateFixed,
  Search,
  Truck,
  Clock,
  Store,
  X,
  ShoppingBag,
  Croissant,
  Pill,
  Apple,
  Smartphone,
  Wrench,
  LayoutGrid,
  MessageCircle,
  ArrowRight,
  Check,
  Minus,
  BadgeCheck,
} from "lucide-react";
import {
  DAILY_UPDATES,
  MOCK_SHOPS,
  SHOP_CATEGORIES,
} from "@/data/mock-shops";
import { isShopOpenNow } from "@/lib/whatsapp";
import { ShopCard } from "@/components/shop-card";
import { useLocationContext } from "@/components/location-context";
import { Button } from "@/components/ui/button";
import type { ShopCategory } from "@/types/nexlo";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<
  ShopCategory,
  React.ComponentType<{ className?: string }>
> = {
  All: LayoutGrid,
  "Kirana & Grocery": ShoppingBag,
  "Bakery & Sweets": Croissant,
  Pharmacy: Pill,
  "Fruits & Veg": Apple,
  "Electronics & Repair": Smartphone,
  Hardware: Wrench,
};

const SHORT_LABELS: Record<ShopCategory, string> = {
  All: "All Shops",
  "Kirana & Grocery": "Kirana",
  "Bakery & Sweets": "Bakery",
  Pharmacy: "Pharmacy",
  "Fruits & Veg": "Fruits & Veg",
  "Electronics & Repair": "Electronics",
  Hardware: "Hardware",
};

const QUICK_CHIPS = [
  "Milk",
  "Samosa",
  "Mango",
  "Paracetamol",
  "USB-C Charger",
];

const SHOP_THUMBS: Record<string, string> = {
  "sharma-fresh-bakery": "/images/shop-bakery.jpg",
  "kisan-mart-fruits-veg": "/images/shop-produce.jpg",
  "gupta-super-kirana": "/images/shop-kirana.jpg",
  "arogya-care-pharmacy": "/images/shop-pharmacy.jpg",
};

export default function HomePage() {
  const { locationText, detecting, detectLocation } = useLocationContext();
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ShopCategory>("All");
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [onlyDelivery, setOnlyDelivery] = useState(false);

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
    <div className="space-y-6 sm:space-y-9 pb-6">
      {/* Compact, High-Purpose Editorial Hero */}
      <section className="border-b border-stone-200/75 bg-gradient-to-b from-[#F4F3EE] to-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Left: Tight Headline + Instant Search */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-[#15803D]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" />
              <span className="truncate">
                {MOCK_SHOPS.length} verified stores near {locationText}
              </span>
            </div>

            <h1 className="text-[28px] sm:text-4xl lg:text-[46px] font-extrabold text-[#111817] leading-[1.09] tracking-[-0.03em]">
              Local shops around you,{" "}
              <span className="font-editorial text-[#15803D] text-[1.12em]">
                one WhatsApp away.
              </span>
            </h1>

            <p className="text-[13px] sm:text-[15px] text-stone-600 max-w-xl leading-relaxed">
              Browse real stock from neighborhood kiranas, bakeries, pharmacies,
              and repair shops—order direct with zero commissions or app markups.
            </p>

            {/* Tight Unified Search Bar */}
            <div className="max-w-2xl rounded-2xl bg-white border border-stone-200/90 p-1.5 shadow-[0_10px_28px_-12px_rgba(17,24,23,0.12)] flex items-center gap-1.5">
              <div className="flex-1 flex items-center gap-2 px-2.5 h-10 min-w-0">
                <Search className="w-4 h-4 text-stone-400 shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder='Search "milk", "samosa", "charger"...'
                  className="w-full bg-transparent text-base sm:text-sm text-[#111817] placeholder:text-stone-400 outline-none min-w-0"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="p-1 text-stone-400 hover:text-stone-700 cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={detectLocation}
                aria-label="Detect GPS location"
                className="inline-flex items-center justify-center gap-1.5 px-3 h-10 rounded-xl bg-stone-100 hover:bg-stone-200/70 text-stone-700 text-xs font-semibold transition-colors cursor-pointer shrink-0"
              >
                <LocateFixed className="w-3.5 h-3.5 text-[#15803D]" />
                <span className="hidden sm:inline">
                  {detecting ? "Locating..." : "Use GPS"}
                </span>
              </button>

              <a
                href="#nearby-shops"
                className="inline-flex items-center justify-center px-4 sm:px-5 h-10 rounded-xl bg-[#111817] text-white text-xs font-semibold hover:bg-stone-800 transition-colors shrink-0"
              >
                Find
              </a>
            </div>

            {/* Popular Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
              <span className="text-[11px] font-medium text-stone-400 shrink-0 mr-1">
                Try:
              </span>
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setQuery(chip)}
                  className={cn(
                    "px-2.5 py-1 rounded-full border text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0",
                    query.toLowerCase() === chip.toLowerCase()
                      ? "bg-[#15803D] border-[#15803D] text-white"
                      : "bg-white/90 border-stone-200/80 text-stone-600 hover:border-[#15803D] hover:text-[#15803D]"
                  )}
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Right Column (Desktop): Clean Framed Neighborhood Spotlight Card */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="rounded-2xl bg-white border border-stone-200/90 p-3 shadow-[0_14px_34px_-16px_rgba(17,24,23,0.14)] space-y-3">
              <div className="grid grid-cols-12 gap-2.5 h-52">
                <div className="col-span-7 rounded-xl overflow-hidden bg-stone-100 relative">
                  <img
                    src="/images/hero-market.jpg"
                    alt="Neighborhood market street"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/65 backdrop-blur-xs text-[10px] font-semibold text-white">
                    Indiranagar Market
                  </span>
                </div>
                <div className="col-span-5 grid grid-rows-2 gap-2.5">
                  <div className="rounded-xl overflow-hidden bg-stone-100">
                    <img
                      src="/images/shop-bakery.jpg"
                      alt="Local bakery counter"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="rounded-xl overflow-hidden bg-stone-100">
                    <img
                      src="/images/products/dairy-eggs.jpg"
                      alt="Fresh dairy and eggs"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#FAFAF8] border border-stone-200/70 px-3.5 py-2.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-[#25D366]/15 text-[#128C7E] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#111817] truncate flex items-center gap-1">
                      Gupta Super Kirana
                      <BadgeCheck className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                    </p>
                    <p className="text-[11px] text-stone-500 truncate tabular-nums">
                      2× Milk, 1× Atta · ₹301 sent on WhatsApp
                    </p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-[#15803D] text-[10px] font-bold shrink-0">
                  0% Fee
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Airbnb-Style Sticky/Clean Category Icon Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-stone-200/80 flex items-center gap-5 sm:gap-8 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          {SHOP_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category];
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "relative flex flex-col items-center gap-1.5 pb-3 pt-1 text-[11px] sm:text-xs font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0",
                  active
                    ? "text-[#111817] font-bold"
                    : "text-stone-500 hover:text-[#111817]"
                )}
              >
                <Icon
                  className={cn(
                    "w-5 h-5 transition-colors",
                    active ? "text-[#15803D]" : "text-stone-400"
                  )}
                />
                <span>{SHORT_LABELS[category]}</span>
                {active && (
                  <motion.span
                    layoutId="categoryActiveLine"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute bottom-0 inset-x-0 h-[2px] rounded-full bg-[#15803D]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Compact Fresh Today Ticker */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orange-600 animate-pulse" />
              <h2 className="text-sm sm:text-base font-extrabold text-[#111817]">
                Fresh from nearby counters today
              </h2>
            </div>
            <Link
              href="/map"
              className="inline-flex items-center gap-1 text-xs font-semibold text-stone-500 hover:text-[#15803D] transition-colors shrink-0"
            >
              Map view
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-2.5 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-3">
            {DAILY_UPDATES.map((update) => (
              <Link
                key={update.id}
                href={`/shop/${update.shopSlug}`}
                className="min-w-[78%] sm:min-w-0 snap-start group rounded-xl bg-[#FFFDF9] border border-amber-200/70 p-3 hover:border-orange-300 hover:shadow-xs transition-all flex items-center gap-3"
              >
                <img
                  src={SHOP_THUMBS[update.shopSlug] ?? "/images/shop-kirana.jpg"}
                  alt={update.shopName}
                  className="w-11 h-11 rounded-lg object-cover shrink-0 border border-black/[0.06]"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-orange-700 truncate">
                      {update.badge}
                    </span>
                    <span className="text-[10px] text-stone-400 shrink-0 tabular-nums">
                      {update.timeAgo}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#111817] line-clamp-1 mt-0.5 group-hover:text-[#15803D] transition-colors">
                    {update.title}
                  </p>
                  <p className="text-[11px] text-stone-500 truncate mt-0.5">
                    {update.shopName}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Nearby Shops Grid */}
        <section id="nearby-shops" className="space-y-4 scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#111817] tabular-nums">
                {filteredShops.length}{" "}
                {filteredShops.length === 1 ? "shop" : "shops"} near you
              </h2>
              <p className="text-xs text-stone-500">
                Sorted by distance · {locationText}
              </p>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
              <button
                type="button"
                onClick={() => setOnlyOpen((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 h-8 rounded-full text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap shrink-0",
                  onlyOpen
                    ? "bg-[#15803D] border-[#15803D] text-white"
                    : "bg-white border-stone-200 text-stone-700 hover:border-stone-300"
                )}
              >
                <Clock className="w-3.5 h-3.5" />
                Open now
              </button>

              <button
                type="button"
                onClick={() => setOnlyDelivery((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 h-8 rounded-full text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap shrink-0",
                  onlyDelivery
                    ? "bg-[#15803D] border-[#15803D] text-white"
                    : "bg-white border-stone-200 text-stone-700 hover:border-stone-300"
                )}
              >
                <Truck className="w-3.5 h-3.5" />
                Home delivery
              </button>

              <Link
                href="/map"
                className="inline-flex items-center gap-1.5 px-3 h-8 rounded-full text-xs font-semibold border border-stone-200 bg-white text-[#111817] hover:border-stone-300 transition-colors whitespace-nowrap shrink-0"
              >
                <MapPin className="w-3.5 h-3.5 text-[#15803D]" />
                Google Map
              </Link>
            </div>
          </div>

          {filteredShops.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center space-y-3">
              <Store className="w-9 h-9 text-stone-400 mx-auto" />
              <h3 className="font-bold text-base text-[#111817]">
                No matching shops found
              </h3>
              <p className="text-xs sm:text-sm text-stone-500 max-w-md mx-auto">
                Try clearing your filters or searching everyday essentials like
                milk, bread, paracetamol, or charger.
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

        {/* Compact Unified Comparison Table */}
        <section className="rounded-2xl bg-white border border-stone-200/85 overflow-hidden">
          <div className="px-5 py-4 sm:px-7 sm:py-5 border-b border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <h2 className="text-lg sm:text-xl font-extrabold text-[#111817]">
              Why neighbors choose NexLo over{" "}
              <span className="font-editorial text-[#15803D] text-[1.1em]">
                5-minute dark stores
              </span>
            </h2>
            <span className="text-xs text-stone-400">
              Transparent local commerce
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-stone-100">
            <div className="p-5 sm:p-6 space-y-3 bg-[#FAFAF8]/60">
              <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                Typical 5-Minute Apps
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-stone-500">
                {[
                  "Handling fees, surge pricing & small-cart penalties",
                  "No local bakeries, pharmacies, or repair shops",
                  "Heavy commissions squeezed from small sellers",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Minus className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 sm:p-6 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#15803D]">
                Local Shops on NexLo
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#111817] font-medium">
                {[
                  "0% commission & zero convenience fees—pay MRP direct",
                  "Order in seconds via pre-filled WhatsApp list or call",
                  "Local delivery or quick store pickup via Google Maps",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Sleek Shopkeeper Banner */}
        <section className="rounded-2xl bg-[#111817] text-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-8 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-xl">
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-400">
                For Local Shopkeepers
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold leading-snug">
                Own a neighborhood shop?{" "}
                <span className="font-editorial text-emerald-400 text-[1.1em]">
                  Go online in 2 minutes.
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-stone-300">
                Showcase products, print a counter QR code, and take WhatsApp
                orders with 0% commission.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link
                href="/partner/register"
                className="inline-flex items-center justify-center gap-1.5 px-5 h-10 rounded-xl bg-[#16A34A] text-white text-xs font-semibold hover:bg-[#15803D] transition-colors"
              >
                Register free
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/partner"
                className="inline-flex items-center justify-center px-4 h-10 rounded-xl border border-white/15 text-white text-xs font-semibold hover:bg-white/10 transition-colors"
              >
                Learn more
              </Link>
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-4 h-44">
            <img
              src="/images/shop-produce.jpg"
              alt="Fresh local produce store"
              className="w-full h-full object-cover"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
