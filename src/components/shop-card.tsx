"use client";

import React from "react";
import Link from "next/link";
import {
  MessageCircle,
  Truck,
  Store,
  Heart,
  BadgeCheck,
  ThumbsUp,
  ChevronRight,
} from "lucide-react";
import type { Shop } from "@/types/nexlo";
import { buildWhatsAppInquiryUrl, formatDistance } from "@/lib/whatsapp";
import { useIsShopOpen } from "@/lib/use-shop-open";
import { useSavedShops } from "@/components/saved-shops-context";
import { cn } from "@/lib/utils";

interface ShopCardProps {
  shop: Shop;
  matchedProductName?: string;
}

export function ShopCard({ shop, matchedProductName }: ShopCardProps) {
  const { isSaved, toggleSave } = useSavedShops();
  const saved = isSaved(shop.id);
  const open = useIsShopOpen(
    shop.openingTime,
    shop.closingTime,
    shop.workingDays
  );

  return (
    <article className="group flex flex-col bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-[0_1px_2px_rgba(17,24,23,0.03)] hover:border-stone-300 hover:shadow-[0_14px_30px_-14px_rgba(17,24,23,0.14)] transition-all duration-300">
      {/* Sleek 16:9 Cover with Clean Scrim */}
      <div className="relative aspect-[16/9] bg-stone-100 overflow-hidden">
        <Link href={`/shop/${shop.slug}`} className="block w-full h-full">
          <img
            src={shop.coverImage}
            alt={shop.name}
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
          />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
          <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/[0.06]" />
        </Link>

        {/* Top Row: Fulfillment Tag & Airbnb-style Frosted Heart */}
        <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-semibold text-[#111817] shadow-xs">
            {shop.deliversLocally ? (
              <>
                <Truck className="w-3 h-3 text-[#15803D]" />
                Delivers locally
              </>
            ) : (
              <>
                <Store className="w-3 h-3 text-orange-600" />
                Store pickup
              </>
            )}
          </span>

          <button
            type="button"
            onClick={() => toggleSave(shop.id)}
            aria-label={saved ? "Remove from saved" : "Save shop"}
            className="w-8 h-8 rounded-full bg-black/35 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/50 active:scale-95 transition-all cursor-pointer"
          >
            <Heart
              className={cn(
                "w-4 h-4 transition-colors",
                saved ? "fill-red-500 text-red-500" : "text-white"
              )}
            />
          </button>
        </div>

        {/* Bottom Scrim Metadata */}
        <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between text-[11px] text-white">
          <span className="font-medium tabular-nums truncate">
            {formatDistance(shop.distanceMeters)} · {shop.area}
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1.5 font-semibold shrink-0",
              open ? "text-emerald-300" : "text-stone-300"
            )}
          >
            <span
              className={cn(
                "w-1.5 h-1.5 rounded-full",
                open ? "bg-emerald-400" : "bg-stone-400"
              )}
            />
            {open ? "Open" : "Closed"}
          </span>
        </div>
      </div>

      {/* Tight, Intentional Card Body */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <Link
                href={`/shop/${shop.slug}`}
                className="font-bold text-[15px] text-[#111817] group-hover:text-[#15803D] transition-colors flex items-center gap-1.5 leading-snug"
              >
                <span className="truncate">{shop.name}</span>
                {shop.isVerified && (
                  <BadgeCheck className="w-4 h-4 text-[#15803D] shrink-0" />
                )}
              </Link>
              <p className="text-[11px] text-stone-500 mt-0.5 truncate tabular-nums">
                {shop.category} · {shop.openingTime}–{shop.closingTime}
              </p>
            </div>

            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 text-[11px] font-semibold tabular-nums shrink-0">
              <ThumbsUp className="w-3 h-3 text-amber-600" />
              {shop.recommendations}
            </span>
          </div>

          {matchedProductName ? (
            <p className="text-xs font-medium text-emerald-900 bg-emerald-50/80 border border-emerald-200/60 px-2.5 py-1 rounded-lg truncate">
              In stock: <span className="font-semibold">{matchedProductName}</span>
            </p>
          ) : (
            <p className="text-xs text-stone-500 leading-relaxed line-clamp-1">
              {shop.tagline}
            </p>
          )}
        </div>

        {/* Clean Action Row (1 Primary WhatsApp CTA + 1 Subtle Text Link) */}
        <div className="pt-2.5 border-t border-stone-100 flex items-center justify-between gap-3">
          <a
            href={buildWhatsAppInquiryUrl(shop.whatsapp, shop.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 h-9 rounded-xl bg-[#25D366] text-white hover:bg-emerald-600 text-xs font-bold transition-colors shadow-xs"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp
          </a>

          <Link
            href={`/shop/${shop.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#111817] hover:text-[#15803D] transition-colors py-1.5"
          >
            <span>Browse {shop.products.length} items</span>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </article>
  );
}
