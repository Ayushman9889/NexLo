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

const QUICK_CHIPS = [
  "Milk",
  "Samosa",
  "Alphonso Mango",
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
    <div className="space-y-16 sm:space-y-20 pb-12">
      {/* Editorial Asymmetric Hero */}
      <section className="relative overflow-hidden border-b border-stone-200/70 bg-gradient-to-b from-[#F4F3EE] to-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Copy & Unified Search */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#15803D]">
              <span className="w-2 h-2 rounded-full bg-[#15803D]" />
              Zero-commission local discovery · {locationText}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#111817] leading-[1.08] tracking-[-0.03em]">
              Your neighborhood shops, <br className="hidden sm:block" />
              now{" "}
              <span className="font-editorial text-[#15803D] text-[1.12em]">
                one message away.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-stone-600 max-w-xl leading-relaxed">
              See what nearby kiranas, bakeries, pharmacies, and repair shops
              actually have in stock—and order straight on WhatsApp or call with
              zero app markups.
            </p>

            {/* Elevated Unified Search Pill */}
            <div className="max-w-2xl rounded-2xl bg-white border border-stone-200/90 p-2 shadow-[0_14px_38px_-14px_rgba(17,24,23,0.14)] flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <div className="flex-1 flex items-center gap-2.5 px-3 h-11">
                <Search className="w-4 h-4 text-stone-400 shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder='Search "milk", "samosa", "paracetamol", or a shop...'
                  className="w-full bg-transparent text-sm text-[#111817] placeholder:text-stone-400 outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="text-stone-400 hover:text-stone-700 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 pl-2 sm:border-l border-stone-100">
                <button
                  type="button"
                  onClick={detectLocation}
                  className="inline-flex items-center gap-1.5 px-3 h-10 rounded-xl bg-stone-100 hover:bg-stone-200/70 text-stone-700 text-xs font-semibold transition-colors cursor-pointer shrink-0"
                >
                  <LocateFixed className="w-3.5 h-3.5 text-[#15803D]" />
                  {detecting ? "Locating..." : "Use GPS"}
                </button>
                <a
                  href="#nearby-shops"
                  className="inline-flex items-center justify-center px-5 h-10 rounded-xl bg-[#111817] text-white text-xs font-semibold hover:bg-stone-800 transition-colors shrink-0"
                >
                  Explore
                </a>
              </div>
            </div>

            {/* Quick Search Links */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-stone-500">
              <span className="font-medium text-stone-400">Popular:</span>
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setQuery(chip)}
                  className="underline decoration-stone-300 underline-offset-4 hover:text-[#15803D] hover:decoration-[#15803D] transition-colors cursor-pointer font-medium"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Composed Bento Showcase */}
          <div className="lg:col-span-5 relative hidden sm:block">
            <div className="grid grid-cols-12 gap-3 h-[390px]">
              <div className="col-span-7 rounded-2xl overflow-hidden border border-black/[0.06] shadow-sm">
                <img
                  src="/images/hero-market.jpg"
                  alt="Neighborhood market street"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-5 grid grid-rows-2 gap-3">
                <div className="rounded-2xl overflow-hidden border border-black/[0.06] shadow-sm">
                  <img
                    src="/images/shop-bakery.jpg"
                    alt="Local bakery counter"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden border border-black/[0.06] shadow-sm">
                  <img
                    src="/images/products/dairy-eggs.jpg"
                    alt="Fresh morning milk and eggs"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Floating Live Order Preview Card */}
            <div className="absolute -bottom-5 -left-4 right-12 rounded-2xl bg-white/95 backdrop-blur-xl border border-stone-200/90 p-3.5 shadow-[0_18px_40px_-14px_rgba(17,24,23,0.18)] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#25D366]/15 text-[#128C7E] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#111817] truncate">
                    Order sent to Gupta Super Kirana
                  </p>
                  <p className="text-[11px] text-stone-500 truncate tabular-nums">
                    2× Amul Milk, 1× Atta · ₹301 · Local delivery in 20m
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-[#15803D] text-[10px] font-bold shrink-0">
                ₹0 Fee
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Discovery Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Animated Category Bar */}
        <section className="border-b border-stone-200/80 pb-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {SHOP_CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category];
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "relative flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0",
                    active
                      ? "text-white font-semibold"
                      : "text-stone-600 hover:text-[#111817] hover:bg-stone-100"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="activeCategoryPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#111817]"
                    />
                  )}
                  <Icon
                    className={cn(
                      "w-4 h-4 relative z-10",
                      active ? "text-emerald-400" : "text-stone-500"
                    )}
                  />
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Fresh Today Editorial Strip */}
        <section className="space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-orange-600">
                Live From Counters Nearby
              </p>
              <h2 className="text-2xl font-extrabold text-[#111817] mt-1">
                Fresh stock & today’s specials
              </h2>
            </div>
            <Link
              href="/map"
              className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-stone-600 hover:text-[#15803D] transition-colors"
            >
              See all on map
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DAILY_UPDATES.map((update) => (
              <Link
                key={update.id}
                href={`/shop/${update.shopSlug}`}
                className="group rounded-2xl bg-white border border-stone-200/80 p-4 hover:border-stone-300 hover:shadow-md transition-all flex flex-col justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={SHOP_THUMBS[update.shopSlug] ?? "/images/shop-kirana.jpg"}
                    alt={update.shopName}
                    className="w-12 h-12 rounded-xl object-cover shrink-0 border border-black/[0.05]"
                  />
                  <div className="min-w-0">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-orange-700">
                      {update.badge} · {update.timeAgo}
                    </span>
                    <h3 className="text-sm font-bold text-[#111817] truncate mt-0.5">
                      {update.shopName}
                    </h3>
                    <p className="text-[11px] text-stone-400">{update.area}</p>
                  </div>
                </div>

                <p className="text-xs text-stone-600 leading-relaxed line-clamp-2 group-hover:text-[#111817] transition-colors">
                  {update.title}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Nearby Shops Grid */}
        <section id="nearby-shops" className="space-y-6 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#15803D]">
                Neighborhood Directory
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111817] mt-1 tabular-nums">
                {filteredShops.length} local{" "}
                {filteredShops.length === 1 ? "shop" : "shops"} near you
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setOnlyOpen((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer",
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
                  "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer",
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
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border border-stone-200 bg-white text-[#111817] hover:border-stone-300 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#15803D]" />
                Map view
              </Link>
            </div>
          </div>

          {filteredShops.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-12 text-center space-y-3">
              <Store className="w-10 h-10 text-stone-400 mx-auto" />
              <h3 className="font-bold text-lg text-[#111817]">
                No matching shops found
              </h3>
              <p className="text-sm text-stone-500 max-w-md mx-auto">
                Try clearing your filters or searching everyday essentials like
                milk, bread, paracetamol, or charger.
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
                Reset filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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

        {/* Refined Editorial Comparison: Local Shops vs 5-Minute Dark Stores */}
        <section className="rounded-3xl bg-white border border-stone-200/80 p-6 sm:p-10 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#15803D]">
              Why NexLo Exists
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111817]">
              Neighborhood trust,{" "}
              <span className="font-editorial text-[#15803D] text-[1.08em]">
                without dark-store markups.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 5-Minute Delivery Apps */}
            <div className="rounded-2xl bg-[#FAFAF8] border border-stone-200/80 p-6 space-y-4">
              <h3 className="font-bold text-base text-stone-500">
                Typical 5-Minute Dark-Store Apps
              </h3>
              <ul className="space-y-3 text-sm text-stone-500">
                {[
                  "Handling fees, surge pricing & small-cart penalties",
                  "Generic warehouse stock—no local bakery or repair shops",
                  "25–30% commission squeezed out of small merchants",
                  "No way to ask the shopkeeper a quick question",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Minus className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* NexLo Local Shops */}
            <div className="rounded-2xl bg-emerald-50/50 border border-emerald-200/80 p-6 space-y-4">
              <h3 className="font-bold text-base text-[#111817]">
                Local Shops on NexLo
              </h3>
              <ul className="space-y-3 text-sm text-[#111817] font-medium">
                {[
                  "0% commission & zero convenience fees—pay MRP directly",
                  "Discover bakeries, hardware, pharmacies & mobile repair nearby",
                  "Order via WhatsApp or call in 10 seconds with a pre-filled list",
                  "Choose home delivery or skip-the-line pickup via Google Maps",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Refined Shopkeeper Callout */}
        <section className="rounded-3xl bg-[#111817] text-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 p-7 sm:p-12 space-y-5">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-400">
              For Shop Owners
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
              Run a local store? Keep your customers{" "}
              <span className="font-editorial text-emerald-400 text-[1.1em]">
                and your margins.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-stone-300 max-w-xl leading-relaxed">
              Upload your product photos in minutes, get a printable counter QR
              code, and receive structured orders directly on your WhatsApp.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/partner/register"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#16A34A] text-white text-sm font-semibold hover:bg-[#15803D] transition-colors"
              >
                Register your shop free
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/partner"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/15 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                How it works
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 h-64 lg:h-full min-h-[260px]">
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
