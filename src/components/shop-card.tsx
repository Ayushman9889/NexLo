"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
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
    <article className="group rounded-2xl bg-white border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex flex-col">
      {/* Photo Cover */}
      <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
        <Link href={`/shop/${shop.slug}`} className="block w-full h-full">
          <img
            src={shop.coverImage}
            alt={shop.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
        </Link>

        {/* Top Row: Delivery Pill + Save Heart */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md shadow-xs",
              shop.deliversLocally
                ? "bg-white/95 text-slate-900"
                : "bg-orange-500/95 text-white"
            )}
          >
            {shop.deliversLocally ? (
              <>
                <Truck className="w-3 h-3 text-emerald-600" />
                Home Delivery
              </>
            ) : (
              <>
                <Store className="w-3 h-3" />
                Pickup Only
              </>
            )}
          </span>

          <button
            type="button"
            onClick={() => toggleSave(shop.id)}
            aria-label={saved ? "Remove from saved" : "Save shop"}
            className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-xs hover:scale-110 transition-transform cursor-pointer"
          >
            <Heart
              className={cn(
                "w-4 h-4 transition-colors",
                saved ? "fill-red-500 text-red-500" : "text-slate-700"
              )}
            />
          </button>
        </div>

        {/* Bottom Overlay: Open status & Distance */}
        <div className="absolute bottom-3 inset-x-3 flex items-center justify-between text-white text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            {formatDistance(shop.distanceMeters)} · {shop.area}
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold",
              open ? "bg-emerald-500/90 text-white" : "bg-slate-900/80 text-slate-200"
            )}
          >
            <span
              className={cn(
                "w-1.5 h-1.5 rounded-full",
                open ? "bg-white animate-pulse" : "bg-red-400"
              )}
            />
            {open ? "Open" : "Closed"}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div>
              <Link
                href={`/shop/${shop.slug}`}
                className="font-bold text-base text-slate-900 group-hover:text-emerald-700 transition-colors flex items-center gap-1.5"
              >
                <span>{shop.name}</span>
                {shop.isVerified && (
                  <BadgeCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                )}
              </Link>
              <p className="text-xs font-medium text-slate-500 mt-0.5">
                {shop.category} · Est. {shop.servingSince}
              </p>
            </div>

            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-50 text-amber-800 text-xs font-bold shrink-0">
              <ThumbsUp className="w-3 h-3 text-amber-600" />
              {shop.recommendations}
            </span>
          </div>

          {matchedProductName && (
            <div className="px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200/70 text-xs text-emerald-800 font-medium">
              In stock: <span className="font-bold">{matchedProductName}</span>
            </div>
          )}

          <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
            {shop.tagline}
          </p>
        </div>

        {/* Footer Actions */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <a
            href={buildWhatsAppInquiryUrl(shop.whatsapp, shop.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#25D366] text-white text-xs font-bold hover:bg-emerald-600 transition-colors shadow-xs"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp
          </a>

          <Link
            href={`/shop/${shop.slug}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-slate-800 hover:text-emerald-600 transition-colors"
          >
            <span>Browse {shop.products.length} items</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
