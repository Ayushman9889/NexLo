"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Navigation,
  MessageCircle,
  Phone,
  Truck,
  Store,
  ArrowUpRight,
  Clock,
} from "lucide-react";
import { useShopsData } from "@/components/shops-data-context";
import {
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsEmbedUrl,
  buildWhatsAppInquiryUrl,
  formatDistance,
} from "@/lib/whatsapp";
import { useIsShopOpen } from "@/lib/use-shop-open";
import { cn } from "@/lib/utils";

export default function MapPage() {
  const { shops } = useShopsData();
  const [selectedShopId, setSelectedShopId] = useState(shops[0]?.id ?? "");
  const selectedShop =
    shops.find((s) => s.id === selectedShopId) ?? shops[0];

  const open = useIsShopOpen(
    selectedShop.openingTime,
    selectedShop.closingTime,
    selectedShop.workingDays
  );

  const embedMapUrl = buildGoogleMapsEmbedUrl(
    selectedShop.latitude,
    selectedShop.longitude,
    selectedShop.name
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#121714]">
            Nearby stores on Google Maps
          </h1>
          <p className="text-xs sm:text-sm text-[#656B67]">
            Tap any store to view its pin, chat on WhatsApp, or launch
            directions.
          </p>
        </div>
        <a
          href={buildGoogleMapsDirectionsUrl(
            selectedShop.latitude,
            selectedShop.longitude,
            selectedShop.name
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 h-9 rounded-full bg-[#121714] text-white text-xs font-semibold hover:bg-zinc-800 transition-colors"
        >
          <Navigation className="w-3.5 h-3.5 text-emerald-400" />
          Directions
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Map */}
        <div className="lg:col-span-7 lg:order-2">
          <div className="relative h-[300px] sm:h-[420px] lg:h-[580px] rounded-2xl overflow-hidden card-surface bg-zinc-100">
            <iframe
              key={selectedShop.id}
              title={`Google Map for ${selectedShop.name}`}
              src={embedMapUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />

            <div className="hidden sm:flex absolute bottom-4 inset-x-4 bg-white/95 backdrop-blur-xl rounded-2xl p-3.5 shadow-xl items-center justify-between gap-3 border border-black/[0.06]">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={selectedShop.coverImage}
                  alt={selectedShop.name}
                  className="w-12 h-12 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="font-bold text-sm text-[#121714] truncate">
                      {selectedShop.name}
                    </h2>
                    <span
                      className={cn(
                        "text-[11px] font-semibold shrink-0",
                        open ? "text-[#15803D]" : "text-zinc-400"
                      )}
                    >
                      · {open ? "Open" : "Closed"}
                    </span>
                  </div>
                  <p className="text-xs text-[#656B67] truncate mt-0.5 tabular-nums">
                    {selectedShop.address} ·{" "}
                    {formatDistance(selectedShop.distanceMeters)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={buildWhatsAppInquiryUrl(
                    selectedShop.whatsapp,
                    selectedShop.name
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-xl bg-[#25D366] text-white text-xs font-bold hover:bg-[#1EBE5D] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
                <Link
                  href={`/shop/${selectedShop.slug}`}
                  className="inline-flex items-center gap-1 px-3.5 h-9 rounded-xl bg-[#121714] text-white text-xs font-bold hover:bg-zinc-800 transition-colors"
                >
                  Catalog
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Store List (Zero Negative-Margin Overflow) */}
        <div className="lg:col-span-5 lg:order-1 min-w-0">
          <div className="flex lg:flex-col gap-3 overflow-x-auto no-scrollbar pb-1 lg:max-h-[580px] lg:overflow-y-auto">
            {shops.map((shop) => {
              const isSelected = shop.id === selectedShop.id;
              return (
                <div
                  key={shop.id}
                  onClick={() => setSelectedShopId(shop.id)}
                  className={cn(
                    "w-[270px] sm:w-[300px] lg:w-auto shrink-0 rounded-2xl bg-white p-3 cursor-pointer transition-all flex items-center gap-3.5 border",
                    isSelected
                      ? "border-[#15803D] ring-2 ring-[#15803D]/15 shadow-sm"
                      : "border-black/[0.06] hover:border-black/15"
                  )}
                >
                  <img
                    src={shop.coverImage}
                    alt={shop.name}
                    className="w-18 h-18 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-bold text-sm text-[#121714] truncate">
                          {shop.name}
                        </h3>
                        <p className="text-xs text-[#656B67] flex items-center gap-1 tabular-nums truncate">
                          <MapPin className="w-3 h-3 text-[#15803D] shrink-0" />
                          {formatDistance(shop.distanceMeters)} · {shop.area}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#656B67] shrink-0">
                        {shop.deliversLocally ? (
                          <Truck className="w-3.5 h-3.5 text-[#15803D]" />
                        ) : (
                          <Store className="w-3.5 h-3.5 text-orange-600" />
                        )}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] pt-1 text-[#656B67] tabular-nums">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {shop.openingTime}–{shop.closingTime}
                      </span>
                      <Link
                        href={`/shop/${shop.slug}`}
                        className="text-[#15803D] font-bold hover:underline flex items-center gap-0.5"
                      >
                        View shop
                        <ArrowUpRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="sm:hidden mt-3 rounded-2xl bg-white card-surface p-2.5 flex items-center gap-2">
            <a
              href={`tel:${selectedShop.phone}`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 rounded-xl bg-[#F3F2ED] text-xs font-semibold text-[#121714]"
            >
              <Phone className="w-3.5 h-3.5 text-[#15803D]" />
              Call
            </a>
            <a
              href={buildWhatsAppInquiryUrl(
                selectedShop.whatsapp,
                selectedShop.name
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 rounded-xl bg-[#25D366] text-white text-xs font-bold"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp
            </a>
            <Link
              href={`/shop/${selectedShop.slug}`}
              className="flex-1 inline-flex items-center justify-center gap-1 h-9 rounded-xl bg-[#121714] text-white text-xs font-bold"
            >
              Catalog
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
