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
  ArrowRight,
} from "lucide-react";
import type { Shop } from "@/types/nexlo";
import {
  buildWhatsAppInquiryUrl,
  formatDistance,
} from "@/lib/whatsapp";
import { useIsShopOpen } from "@/lib/use-shop-open";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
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
    <Card className="overflow-hidden flex flex-col hover:shadow-md transition-all group">
      {/* Cover Image */}
      <div className="relative h-40 bg-slate-100 overflow-hidden">
        <Link href={`/shop/${shop.slug}`}>
          <img
            src={shop.coverImage}
            alt={shop.name}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <Badge variant={open ? "emerald" : "danger"}>
            <span
              className={cn(
                "w-1.5 h-1.5 rounded-full",
                open ? "bg-emerald-600 animate-pulse" : "bg-red-500"
              )}
            />
            {open ? "Open Now" : "Closed"}
          </Badge>
          <Badge variant={shop.deliversLocally ? "dark" : "saffron"}>
            {shop.deliversLocally ? (
              <>
                <Truck className="w-3 h-3" />
                Delivers
              </>
            ) : (
              <>
                <Store className="w-3 h-3" />
                Pickup Only
              </>
            )}
          </Badge>
        </div>

        {/* Save Button */}
        <button
          type="button"
          onClick={() => toggleSave(shop.id)}
          aria-label={saved ? "Remove from saved" : "Save shop"}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center shadow-xs hover:scale-105 transition-transform cursor-pointer"
        >
          <Heart
            className={cn(
              "w-4 h-4 transition-colors",
              saved ? "fill-red-500 text-red-500" : "text-slate-600"
            )}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <Link
                href={`/shop/${shop.slug}`}
                className="font-bold text-base text-foreground hover:text-emerald transition-colors flex items-center gap-1.5"
              >
                <span>{shop.name}</span>
                {shop.isVerified && (
                  <BadgeCheck className="w-4 h-4 text-emerald shrink-0" />
                )}
              </Link>
              <p className="text-xs font-medium text-muted mt-0.5">
                {shop.category} · Serving since {shop.servingSince}
              </p>
            </div>
          </div>

          {matchedProductName && (
            <div className="mt-2 px-2.5 py-1.5 rounded-lg bg-orange-50 border border-orange-200 text-xs text-orange-800 font-medium">
              Has in stock: <span className="font-bold">{matchedProductName}</span>
            </div>
          )}

          <p className="text-xs text-slate-600 mt-2 line-clamp-2">
            {shop.tagline}
          </p>
        </div>

        <div className="space-y-3 pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between text-xs text-muted">
            <span className="flex items-center gap-1 font-medium text-slate-700">
              <MapPin className="w-3.5 h-3.5 text-emerald" />
              {formatDistance(shop.distanceMeters)} · {shop.area}
            </span>
            <span className="flex items-center gap-1 font-medium">
              <ThumbsUp className="w-3.5 h-3.5 text-amber" />
              {shop.recommendations}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={buildWhatsAppInquiryUrl(shop.whatsapp, shop.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-xl bg-whatsapp text-white text-xs font-semibold hover:bg-emerald transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp
            </a>
            <Link
              href={`/shop/${shop.slug}`}
              className="inline-flex items-center justify-center gap-1 h-9 px-3 rounded-xl border border-border bg-surface text-foreground text-xs font-semibold hover:bg-slate-50 transition-colors"
            >
              View Shop
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
}
