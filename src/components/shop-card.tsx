"use client";

import React from "react";
import Link from "next/link";
import {
  MessageCircle,
  Truck,
  Store,
  Heart,
  BadgeCheck,
  ArrowUpRight,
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
    <article className="group flex flex-col bg-white rounded-2xl border border-stone-200/85 overflow-hidden hover:border-stone-300 hover:shadow-[0_14px_34px_-14px_rgba(17,24,23,0.14)] transition-all duration-300">
      {/* Crisp Photo Frame with Subtle Inner Hairline */}
      <div className="relative aspect-[16/10] bg-stone-100 overflow-hidden">
        <Link href={`/shop/${shop.slug}`} className="block w-full h-full">
          <img
            src={shop.coverImage}
            alt={shop.name}
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
          />
          <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/[0.06]" />
        </Link>

        {/* Accessible 36px+ Touch Target Bookmark */}
        <button
          type="button"
          onClick={() => toggleSave(shop.id)}
          aria-label={saved ? "Remove from saved" : "Save shop"}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-xs hover:scale-105 active:scale-95 transition-transform cursor-pointer"
        >
          <Heart
            className={cn(
              "w-4 h-4 transition-colors",
              saved ? "fill-red-500 text-red-500" : "text-stone-700"
            )}
          />
        </button>

        {/* Single Clean Distance Badge */}
        <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-white text-[11px] font-medium tabular-nums">
          {formatDistance(shop.distanceMeters)}
        </span>
      </div>

      {/* Breathable Editorial Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <Link
                href={`/shop/${shop.slug}`}
                className="font-bold text-[15px] sm:text-base text-[#111817] group-hover:text-[#15803D] transition-colors flex items-center gap-1.5 leading-snug"
              >
                <span className="truncate">{shop.name}</span>
                {shop.isVerified && (
                  <BadgeCheck className="w-4 h-4 text-[#15803D] shrink-0" />
                )}
              </Link>
              <p className="text-xs text-stone-500 mt-0.5 truncate">
                {shop.category} · {shop.area}
              </p>
            </div>

            <span
              className={cn(
                "inline-flex items-center gap-1.5 text-[11px] font-semibold shrink-0 pt-0.5",
                open ? "text-emerald-700" : "text-stone-400"
              )}
            >
              <span
                className={cn(
                  "w-1.5 h-1.5 rounded-full",
                  open ? "bg-emerald-600" : "bg-stone-400"
                )}
              />
              {open ? "Open" : "Closed"}
            </span>
          </div>

          {matchedProductName ? (
            <p className="text-xs font-medium text-emerald-900 bg-emerald-50/80 border border-emerald-200/60 px-2.5 py-1.5 rounded-lg truncate">
              In stock: <span className="font-semibold">{matchedProductName}</span>
            </p>
          ) : (
            <p className="text-xs text-stone-500 leading-relaxed line-clamp-2">
              {shop.tagline}
            </p>
          )}
        </div>

        {/* Clean Metadata & Mobile-Ergonomic Actions */}
        <div className="pt-3 border-t border-stone-100 space-y-3">
          <div className="flex items-center justify-between text-[11px] text-stone-500">
            <span className="inline-flex items-center gap-1.5 font-medium text-stone-700">
              {shop.deliversLocally ? (
                <>
                  <Truck className="w-3.5 h-3.5 text-[#15803D]" />
                  Local delivery
                </>
              ) : (
                <>
                  <Store className="w-3.5 h-3.5 text-orange-600" />
                  Store pickup
                </>
              )}
            </span>
            <span className="tabular-nums">
              {shop.openingTime}–{shop.closingTime}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={buildWhatsAppInquiryUrl(shop.whatsapp, shop.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 h-9 rounded-xl bg-[#25D366]/12 text-[#128C7E] hover:bg-[#25D366] hover:text-white text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp
            </a>

            <Link
              href={`/shop/${shop.slug}`}
              className="inline-flex items-center justify-center gap-1 h-9 rounded-xl border border-stone-200/90 bg-[#FAFAF8] text-[#111817] hover:bg-stone-100 text-xs font-semibold transition-colors"
            >
              <span>Catalog ({shop.products.length})</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
