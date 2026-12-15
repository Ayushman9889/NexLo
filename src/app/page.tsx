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
} from "lucide-react";
import {
  DAILY_UPDATES,
  MOCK_SHOPS,
  SHOP_CATEGORIES,
} from "@/data/mock-shops";
import { isShopOpenNow } from "@/lib/whatsapp";
import { ShopCard } from "@/components/shop-card";
import { useLocationContext } from "@/components/location-context";
import { useSearchContext } from "@/components/search-context";
import { Button } from "@/components/ui/button";
import type { ShopCategory } from "@/types/nexlo";
import { cn } from "@/lib/utils";

const CATEGORY_PHOTOS: Record<ShopCategory, string> = {
  All: "/images/hero-market.jpg",
  "Kirana & Grocery": "/images/shop-kirana.jpg",
  "Bakery & Sweets": "/images/shop-bakery.jpg",
  Pharmacy: "/images/shop-pharmacy.jpg",
  "Fruits & Veg": "/images/shop-produce.jpg",
  "Electronics & Repair": "/images/shop-electronics.jpg",
  Hardware: "/images/shop-hardware.jpg",
};

const SHORT_LABELS: Record<ShopCategory, string> = {
  All: "All",
  "Kirana & Grocery": "Kirana",
  "Bakery & Sweets": "Bakery",
  Pharmacy: "Pharmacy",
  "Fruits & Veg": "Fresh Veg",
  "Electronics & Repair": "Electronics",
  Hardware: "Hardware",
};

export default function HomePage() {
  const { locationText } = useLocationContext();
  const { query, setQuery } = useSearchContext();
  const [selectedCategory, setSelectedCategory] = useState<ShopCategory>("All");
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [onlyDelivery, setOnlyDelivery] = useState(false);

  const featuredProducts = useMemo(() => {
    return MOCK_SHOPS.flatMap((shop) =>
      shop.products.slice(0, 2).map((product) => ({ shop, product }))
    ).slice(0, 8);
  }, []);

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

  const showDiscoveryShelves = !query.trim() && selectedCategory === "All" && !onlyOpen && !onlyDelivery;

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-8 sm:space-y-10">
      {/* Photo-Thumb Category Strip (Swiggy / Blinkit / Airbnb style) */}
      <section aria-label="Categories">
        <div className="flex items-start gap-4 sm:gap-7 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 py-1">
          {SHOP_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className="flex flex-col items-center gap-2 shrink-0 cursor-pointer group"
              >
                <div
                  className={cn(
                    "w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden transition-all bg-zinc-100",
                    active
                      ? "ring-2 ring-[#0F6B3E] ring-offset-2 scale-[1.03]"
                      : "ring-1 ring-black/[0.06] group-hover:scale-[1.03]"
                  )}
                >
                  <img
                    src={CATEGORY_PHOTOS[category]}
                    alt={SHORT_LABELS[category]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span
                  className={cn(
                    "text-[11px] sm:text-xs font-medium whitespace-nowrap transition-colors",
                    active
                      ? "font-bold text-[#0F6B3E]"
                      : "text-zinc-600 group-hover:text-zinc-900"
                  )}
                >
                  {SHORT_LABELS[category]}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Dual Visual Marketplace Banners */}
      {showDiscoveryShelves && (
        <section className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3.5 -mx-4 px-4 sm:mx-0 sm:px-0 md:grid md:grid-cols-2 md:gap-5">
          {/* Banner 1 */}
          <a
            href="#nearby-stores"
            className="min-w-[86%] sm:min-w-[380px] md:min-w-0 snap-start rounded-2xl bg-[#0F6B3E] text-white overflow-hidden grid grid-cols-12 items-center min-h-[156px] sm:min-h-[176px] group"
          >
            <div className="col-span-7 p-5 sm:p-6 space-y-2">
              <span className="inline-block px-2 py-0.5 rounded-md bg-white/15 text-[10px] font-bold uppercase tracking-wider text-emerald-100">
                0% Commission
              </span>
              <h2 className="text-lg sm:text-xl font-extrabold leading-snug">
                Direct WhatsApp orders from {locationText.split(",")[0]}
              </h2>
              <p className="text-xs text-emerald-100/90 hidden sm:block">
                No surge or platform fees. Local delivery or quick pickup.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-bold pt-1 group-hover:translate-x-0.5 transition-transform">
                Browse stores <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="col-span-5 h-full">
              <img
                src="/images/hero-market.jpg"
                alt="Neighborhood shops"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </a>

          {/* Banner 2 */}
          <Link
            href={`/shop/${DAILY_UPDATES[0].shopSlug}`}
            className="min-w-[86%] sm:min-w-[380px] md:min-w-0 snap-start rounded-2xl bg-[#F7F3EC] text-zinc-900 overflow-hidden grid grid-cols-12 items-center min-h-[156px] sm:min-h-[176px] group"
          >
            <div className="col-span-7 p-5 sm:p-6 space-y-2">
              <span className="inline-block px-2 py-0.5 rounded-md bg-orange-600/10 text-[10px] font-bold uppercase tracking-wider text-orange-700">
                Fresh Today
              </span>
              <h2 className="text-lg sm:text-xl font-extrabold leading-snug">
                {DAILY_UPDATES[0].title}
              </h2>
              <p className="text-xs text-zinc-600">
                {DAILY_UPDATES[0].shopName} · {DAILY_UPDATES[0].timeAgo}
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F6B3E] pt-1 group-hover:translate-x-0.5 transition-transform">
                Order fresh <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="col-span-5 h-full">
              <img
                src="/images/shop-bakery.jpg"
                alt="Fresh bakery batch"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </Link>
        </section>
      )}

      {/* Product-First Shelf: Quick Essentials Nearby */}
      {showDiscoveryShelves && (
        <section className="space-y-3.5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-extrabold text-zinc-900">
              In stock near you right now
            </h2>
            <Link
              href="/map"
              className="text-xs font-semibold text-zinc-500 hover:text-[#0F6B3E] transition-colors inline-flex items-center gap-1"
            >
              See map <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3 -mx-4 px-4 sm:mx-0 sm:px-0 pb-1">
            {featuredProducts.map(({ shop, product }) => (
              <Link
                key={product.id}
                href={`/shop/${shop.slug}`}
                className="w-[152px] sm:w-[172px] snap-start shrink-0 rounded-2xl bg-white card-elevated border border-zinc-200/60 p-2.5 flex flex-col justify-between gap-2.5 group"
              >
                <div>
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-zinc-100 mb-2">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {product.isFreshToday && (
                      <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-orange-600 text-white text-[9px] font-bold">
                        Fresh
                      </span>
                    )}
                  </div>
                  <h3 className="text-xs font-bold text-zinc-900 line-clamp-2 leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-[11px] text-zinc-500 mt-0.5">
                    {product.unit}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div>
                    <span className="text-sm font-extrabold text-zinc-900 tabular-nums">
                      ₹{product.price}
                    </span>
                    <p className="text-[10px] text-zinc-400 truncate max-w-[85px]">
                      {shop.name}
                    </p>
                  </div>
                  <span className="w-7 h-7 rounded-lg bg-emerald-50 text-[#0F6B3E] group-hover:bg-[#0F6B3E] group-hover:text-white flex items-center justify-center transition-colors">
                    <Plus className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Nearby Local Stores Grid */}
      <section id="nearby-stores" className="space-y-4 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-zinc-900 tabular-nums">
              {selectedCategory === "All"
                ? `Local stores near ${locationText.split(",")[0]}`
                : `${selectedCategory} near you`}
              <span className="text-zinc-400 font-semibold ml-2 text-base">
                ({filteredShops.length})
              </span>
            </h1>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
            <button
              type="button"
              onClick={() => setOnlyOpen((v) => !v)}
              className={cn(
                "inline-flex items-center gap-1.5 px-3.5 h-8 rounded-full text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap shrink-0",
                onlyOpen
                  ? "bg-zinc-900 border-zinc-900 text-white"
                  : "bg-white border-zinc-200 text-zinc-700 hover:border-zinc-300"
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
                  ? "bg-zinc-900 border-zinc-900 text-white"
                  : "bg-white border-zinc-200 text-zinc-700 hover:border-zinc-300"
              )}
            >
              <Truck className="w-3.5 h-3.5" />
              Home delivery
            </button>

            <Link
              href="/map"
              className="inline-flex items-center gap-1.5 px-3.5 h-8 rounded-full text-xs font-semibold border border-zinc-200 bg-white text-zinc-800 hover:border-zinc-300 transition-colors whitespace-nowrap shrink-0"
            >
              <MapPin className="w-3.5 h-3.5 text-[#0F6B3E]" />
              Map view
            </Link>
          </div>
        </div>

        {filteredShops.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-[#F7F7F5] p-10 text-center space-y-3">
            <Store className="w-9 h-9 text-zinc-400 mx-auto" />
            <h3 className="font-bold text-base text-zinc-900">
              No matching shops found
            </h3>
            <p className="text-xs sm:text-sm text-zinc-500 max-w-md mx-auto">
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-7">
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

      {/* Clean Subtle Shopkeeper Strip */}
      <section className="rounded-2xl bg-[#F7F7F5] border border-zinc-200/70 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-base sm:text-lg font-extrabold text-zinc-900">
            Own a neighborhood store?
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600">
            List your products in 2 minutes, get a free counter QR code, and
            receive WhatsApp orders with 0% commission.
          </p>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            href="/partner/register"
            className="inline-flex items-center justify-center gap-1.5 px-4 h-10 rounded-xl bg-[#0F6B3E] text-white text-xs font-semibold hover:bg-[#0B522F] transition-colors"
          >
            List your shop
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/partner"
            className="inline-flex items-center justify-center px-4 h-10 rounded-xl border border-zinc-200 bg-white text-zinc-800 text-xs font-semibold hover:bg-zinc-50 transition-colors"
          >
            Learn more
          </Link>
        </div>
      </section>
    </div>
  );
}
