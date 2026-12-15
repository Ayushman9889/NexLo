"use client";

import React from "react";
import Link from "next/link";
import {
  BadgeCheck,
  ChevronRight,
  Heart,
  MessageCircle,
  Store,
  ThumbsUp,
  Truck,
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
    <article className="group card-surface rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-0.5">
      {/* Photo Surface */}
      <div className="relative aspect-[16/10] bg-zinc-100 overflow-hidden">
        <Link href={`/shop/${shop.slug}`} className="block w-full h-full">
          <img
            src={shop.coverImage}
            alt={shop.name}
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
          />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        </Link>

        {/* Bookmark Button */}
        <button
          type="button"
          onClick={() => toggleSave(shop.id)}
          aria-label={saved ? "Remove from saved" : "Save shop"}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/35 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/50 active:scale-95 transition-all cursor-pointer"
        >
          <Heart
            className={cn(
              "w-4 h-4 transition-colors",
              saved ? "fill-red-500 text-red-500" : "text-white"
            )}
          />
        </button>

        {/* Bottom Scrim Info */}
        <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between text-[11px] text-white">
          <span className="font-semibold tabular-nums">
            {formatDistance(shop.distanceMeters)} · {shop.area}
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1 font-semibold",
              open ? "text-emerald-300" : "text-zinc-300"
            )}
          >
            <span
              className={cn(
                "w-1.5 h-1.5 rounded-full",
                open ? "bg-emerald-400" : "bg-zinc-400"
              )}
            />
            {open ? "Open" : "Closed"}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <Link
                href={`/shop/${shop.slug}`}
                className="font-bold text-[15px] text-[#121714] group-hover:text-[#15803D] transition-colors flex items-center gap-1.5"
              >
                <span className="truncate">{shop.name}</span>
                {shop.isVerified && (
                  <BadgeCheck className="w-4 h-4 text-[#15803D] shrink-0" />
                )}
              </Link>
              <p className="text-xs text-[#656B67] mt-0.5 truncate tabular-nums">
                {shop.category} · {shop.openingTime}–{shop.closingTime}
              </p>
            </div>

            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#F3F2ED] text-[#121714] text-[11px] font-bold shrink-0 tabular-nums">
              <ThumbsUp className="w-3 h-3 text-amber-600" />
              {shop.recommendations}
            </span>
          </div>

          {matchedProductName ? (
            <p className="text-xs font-semibold text-[#15803D] bg-emerald-50/80 px-2.5 py-1 rounded-lg truncate">
              In stock: {matchedProductName}
            </p>
          ) : (
            <p className="text-xs text-[#656B67] line-clamp-1">
              {shop.deliveryNote}
            </p>
          )}
        </div>

        <div className="pt-3 border-t border-black/[0.05] flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#656B67]">
            {shop.deliversLocally ? (
              <>
                <Truck className="w-3.5 h-3.5 text-[#15803D]" />
                Home delivery
              </>
            ) : (
              <>
                <Store className="w-3.5 h-3.5 text-orange-600" />
                Store pickup
              </>
            )}
          </span>

          <div className="flex items-center gap-2">
            <a
              href={buildWhatsAppInquiryUrl(shop.whatsapp, shop.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 h-8 rounded-lg bg-[#25D366]/12 text-[#128C7E] hover:bg-[#25D366] hover:text-white text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp
            </a>

            <Link
              href={`/shop/${shop.slug}`}
              className="inline-flex items-center gap-0.5 px-2.5 h-8 rounded-lg bg-[#F3F2ED] hover:bg-[#E6E4DD] text-[#121714] text-xs font-semibold transition-colors"
            >
              View
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
