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
  ShieldCheck,
} from "lucide-react";
import {
  DAILY_UPDATES,
  MOCK_SHOPS,
  SHOP_CATEGORIES,
} from "@/data/mock-shops";
import { isShopOpenNow } from "@/lib/whatsapp";
import { ShopCard } from "@/components/shop-card";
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

const QUICK_CHIPS = ["Milk", "Samosa", "Alphonso Mango", "Paracetamol", "USB-C Charger"];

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
    <div className="space-y-12">
      {/* Full-Bleed Modern Photographic Hero */}
      <section className="relative overflow-hidden bg-slate-950">
        <img
          src="/images/hero-market.jpg"
          alt="Local neighborhood market street"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/75 to-slate-950/45" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-emerald-300 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4" />
              0% Commission · Direct WhatsApp & Call Ordering
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
              Your neighborhood shops,{" "}
              <span className="text-emerald-400">one WhatsApp away.</span>
            </h1>

            <p className="text-sm sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
              Skip inflated app prices. Browse real products from nearby
              kiranas, bakeries, pharmacies, and hardware stores—get local
              delivery or pick up on your way.
            </p>
          </div>

          {/* Unified Floating Search Bar */}
          <div className="mt-8 max-w-4xl rounded-2xl bg-white p-2 shadow-2xl border border-white/20 grid grid-cols-1 md:grid-cols-12 gap-2">
            <div className="md:col-span-4 flex items-center gap-2 px-3 h-12 rounded-xl bg-slate-50 border border-slate-200/70">
              <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
              <input
                type="text"
                value={locationText}
                onChange={(e) => setLocationText(e.target.value)}
                aria-label="Your location"
                className="w-full bg-transparent text-sm font-semibold text-slate-900 outline-none"
              />
              <button
                type="button"
                onClick={handleDetectLocation}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors shrink-0 cursor-pointer"
              >
                <LocateFixed className="w-3.5 h-3.5" />
                {detecting ? "..." : "Detect"}
              </button>
            </div>

            <div className="md:col-span-8 flex items-center gap-2 px-3.5 h-12 rounded-xl bg-white focus-within:ring-2 focus-within:ring-emerald-500/20">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Search shops or items (e.g. "milk", "cake", "dawai", "charger")...'
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Quick Search Chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-300 font-medium">Popular nearby:</span>
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => setQuery(chip)}
                className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors cursor-pointer font-medium"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Visual Category Strip */}
        <section className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-1">
          {SHOP_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category];
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold whitespace-nowrap border transition-all cursor-pointer shrink-0",
                  active
                    ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                    : "bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                )}
              >
                <Icon
                  className={cn(
                    "w-4 h-4",
                    active ? "text-emerald-400" : "text-emerald-600"
                  )}
                />
                <span>{category}</span>
              </button>
            );
          })}
        </section>

        {/* Today's Fresh Stock & Local Deals */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Today’s Fresh Stock & Local Deals
                </h2>
                <p className="text-xs text-slate-500">
                  Real-time updates posted by shopkeepers near {locationText}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DAILY_UPDATES.map((update) => (
              <Link
                key={update.id}
                href={`/shop/${update.shopSlug}`}
                className="group rounded-2xl bg-white border border-slate-200/80 p-4 hover:shadow-md hover:border-orange-300 transition-all flex flex-col justify-between gap-3"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-orange-50 text-orange-700 border border-orange-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                      {update.badge}
                    </span>
                    <span className="text-[11px] font-medium text-slate-400">
                      {update.timeAgo}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-900 leading-snug group-hover:text-emerald-700 transition-colors">
                    {update.title}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-700">
                  <span>
                    {update.shopName} · {update.area}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Nearby Shops Grid */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Nearby Local Shops ({filteredShops.length})
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Sorted by distance from {locationText}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setOnlyOpen((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer",
                  onlyOpen
                    ? "bg-emerald-600 border-emerald-600 text-white shadow-xs"
                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                )}
              >
                <Clock className="w-3.5 h-3.5" />
                Open Now
              </button>

              <button
                type="button"
                onClick={() => setOnlyDelivery((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer",
                  onlyDelivery
                    ? "bg-emerald-600 border-emerald-600 text-white shadow-xs"
                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                )}
              >
                <Truck className="w-3.5 h-3.5" />
                Home Delivery
              </button>

              <Link
                href="/map"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                Open Google Map
              </Link>
            </div>
          </div>

          {filteredShops.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center space-y-3">
              <Store className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="font-bold text-lg text-slate-900">
                No matching shops found
              </h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                Try clearing your filters or searching everyday items like milk,
                bread, paracetamol, or charger.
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
                Reset All Filters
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

        {/* How NexLo Works — Editorial Bento Section */}
        <section className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-10 shadow-xs space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
              How NexLo Works
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Real neighborhood shopping, without middlemen or extra fees
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                icon: Search,
                title: "Find Nearby Stock",
                desc: "Search by product or store category to see which local shop has what you need right now.",
              },
              {
                step: "02",
                icon: MessageCircle,
                title: "Order on WhatsApp or Call",
                desc: "Tap + on items to build a clean order list and send it straight to the shopkeeper's WhatsApp.",
              },
              {
                step: "03",
                icon: Truck,
                title: "Local Delivery or Pickup",
                desc: "Get it delivered by the shop's staff or swing by using Google Maps directions—pay the shop directly.",
              },
            ].map(({ step, icon: Icon, title, desc }) => (
              <div
                key={step}
                className="rounded-2xl bg-slate-50 border border-slate-200/60 p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-extrabold text-slate-200">
                    {step}
                  </span>
                </div>
                <h3 className="font-bold text-base text-slate-900">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Shopkeeper CTA Banner */}
        <section className="rounded-3xl bg-slate-900 text-white p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
              For Local Shop Owners
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Own a neighborhood shop? Go online in 2 minutes.
            </h2>
            <p className="text-sm text-slate-300">
              Showcase your products, get a free QR code for your counter, and
              receive customer orders directly on WhatsApp with 0% commission.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/partner/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 text-white text-sm font-bold hover:bg-emerald-600 transition-colors"
            >
              List Your Shop Free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/partner"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 text-white text-sm font-semibold hover:bg-white/20 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
