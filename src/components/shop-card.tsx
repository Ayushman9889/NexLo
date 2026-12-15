"use client";

import React from "react";
import Link from "next/link";
import {
  BadgeCheck,
  Heart,
  MessageCircle,
  ThumbsUp,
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
    <article className="group flex flex-col">
      {/* Frameless Airbnb-Style Photo Surface */}
      <div className="relative aspect-[16/10] rounded-2xl bg-zinc-100 overflow-hidden">
        <Link href={`/shop/${shop.slug}`} className="block w-full h-full">
          <img
            src={shop.coverImage}
            alt={shop.name}
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
          />
          <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/[0.06] rounded-2xl" />
        </Link>

        {/* Subtle Top-Left Distance / Fulfillment Pill */}
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-semibold text-zinc-900 shadow-xs tabular-nums">
          {formatDistance(shop.distanceMeters)}
        </span>

        {/* Frosted Bookmark Heart */}
        <button
          type="button"
          onClick={() => toggleSave(shop.id)}
          aria-label={saved ? "Remove from saved" : "Save shop"}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/45 active:scale-95 transition-all cursor-pointer"
        >
          <Heart
            className={cn(
              "w-4 h-4 transition-colors",
              saved ? "fill-red-500 text-red-500" : "text-white"
            )}
          />
        </button>
      </div>

      {/* Calm, Crisp Typographic Stack */}
      <div className="pt-3 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <Link
            href={`/shop/${shop.slug}`}
            className="font-bold text-[15px] text-zinc-900 group-hover:text-[#0F6B3E] transition-colors flex items-center gap-1 min-w-0"
          >
            <span className="truncate">{shop.name}</span>
            {shop.isVerified && (
              <BadgeCheck className="w-4 h-4 text-[#0F6B3E] shrink-0" />
            )}
          </Link>

          <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-800 shrink-0 tabular-nums">
            <ThumbsUp className="w-3 h-3 text-amber-600" />
            {shop.recommendations}
          </span>
        </div>

        <p className="text-[13px] text-zinc-500 truncate">
          {shop.category} · {shop.area}
        </p>

        {matchedProductName && (
          <p className="text-xs font-semibold text-[#0F6B3E] truncate">
            In stock: {matchedProductName}
          </p>
        )}

        <div className="flex items-center justify-between pt-1 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-zinc-700">
            <span
              className={cn(
                "w-1.5 h-1.5 rounded-full",
                open ? "bg-emerald-600" : "bg-zinc-400"
              )}
            />
            {open ? "Open" : "Closed"} ·{" "}
            <span className="text-zinc-500">
              {shop.deliversLocally ? "Home delivery" : "Store pickup"}
            </span>
          </span>

          <a
            href={buildWhatsAppInquiryUrl(shop.whatsapp, shop.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#0F6B3E] hover:underline underline-offset-4"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
