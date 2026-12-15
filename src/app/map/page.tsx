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
import { MOCK_SHOPS } from "@/data/mock-shops";
import {
  buildGoogleMapsDirectionsUrl,
  buildWhatsAppInquiryUrl,
  formatDistance,
} from "@/lib/whatsapp";
import { useIsShopOpen } from "@/lib/use-shop-open";
import { cn } from "@/lib/utils";

export default function MapPage() {
  const [selectedShopId, setSelectedShopId] = useState(MOCK_SHOPS[0].id);
  const selectedShop =
    MOCK_SHOPS.find((s) => s.id === selectedShopId) ?? MOCK_SHOPS[0];

  const open = useIsShopOpen(
    selectedShop.openingTime,
    selectedShop.closingTime,
    selectedShop.workingDays
  );

  const embedMapUrl = `https://maps.google.com/maps?q=${selectedShop.latitude},${selectedShop.longitude}&z=16&output=embed`;

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-zinc-900">
            Nearby stores on Google Maps
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500">
            Select a store to view its exact location or launch turn-by-turn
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
          className="inline-flex items-center gap-2 px-4 h-9 rounded-full bg-zinc-900 text-white text-xs font-semibold hover:bg-zinc-800 transition-colors"
        >
          <Navigation className="w-3.5 h-3.5 text-emerald-400" />
          Directions
        </a>
      </div>

      {/* Airbnb-Style Split View: List Left, Map Right on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Map Column (First on Mobile, Right on Desktop) */}
        <div className="lg:col-span-7 lg:order-2">
          <div className="relative h-[310px] sm:h-[420px] lg:h-[580px] rounded-2xl overflow-hidden border border-zinc-200/80 bg-zinc-100">
            <iframe
              key={selectedShop.id}
              title={`Google Map for ${selectedShop.name}`}
              src={embedMapUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />

            <div className="hidden sm:flex absolute bottom-4 inset-x-4 bg-white/95 backdrop-blur-xl rounded-2xl p-3.5 shadow-xl items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={selectedShop.coverImage}
                  alt={selectedShop.name}
                  className="w-12 h-12 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="font-bold text-sm text-zinc-900 truncate">
                      {selectedShop.name}
                    </h2>
                    <span
                      className={cn(
                        "text-[11px] font-semibold shrink-0",
                        open ? "text-[#0F6B3E]" : "text-zinc-400"
                      )}
                    >
                      · {open ? "Open" : "Closed"}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 truncate mt-0.5 tabular-nums">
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
                  className="inline-flex items-center gap-1 px-3.5 h-9 rounded-xl bg-zinc-900 text-white text-xs font-bold hover:bg-zinc-800 transition-colors"
                >
                  Catalog
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Store List */}
        <div className="lg:col-span-5 lg:order-1">
          <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3 -mx-4 px-4 lg:mx-0 lg:px-0 lg:flex-col lg:max-h-[580px] lg:overflow-y-auto lg:pr-1">
            {MOCK_SHOPS.map((shop) => {
              const isSelected = shop.id === selectedShop.id;
              return (
                <div
                  key={shop.id}
                  onClick={() => setSelectedShopId(shop.id)}
                  className={cn(
                    "min-w-[82%] sm:min-w-[300px] lg:min-w-0 snap-start rounded-2xl bg-white p-3 cursor-pointer transition-all flex items-center gap-3.5 border",
                    isSelected
                      ? "border-[#0F6B3E] ring-2 ring-[#0F6B3E]/15 shadow-sm"
                      : "border-zinc-200/75 hover:border-zinc-300"
                  )}
                >
                  <img
                    src={shop.coverImage}
                    alt={shop.name}
                    className="w-20 h-20 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-bold text-sm text-zinc-900 truncate">
                          {shop.name}
                        </h3>
                        <p className="text-xs text-zinc-500 flex items-center gap-1 tabular-nums">
                          <MapPin className="w-3 h-3 text-[#0F6B3E] shrink-0" />
                          {formatDistance(shop.distanceMeters)} · {shop.area}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-zinc-600 shrink-0">
                        {shop.deliversLocally ? (
                          <>
                            <Truck className="w-3 h-3 text-[#0F6B3E]" />
                            Delivers
                          </>
                        ) : (
                          <>
                            <Store className="w-3 h-3 text-orange-600" />
                            Pickup
                          </>
                        )}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] pt-1 text-zinc-500 tabular-nums">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {shop.openingTime}–{shop.closingTime}
                      </span>
                      <Link
                        href={`/shop/${shop.slug}`}
                        className="text-[#0F6B3E] font-bold hover:underline flex items-center gap-0.5"
                      >
                        Open
                        <ArrowUpRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Active Shop Quick Actions */}
          <div className="sm:hidden mt-3.5 rounded-2xl bg-[#F7F7F5] p-2.5 flex items-center gap-2">
            <a
              href={`tel:${selectedShop.phone}`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 rounded-xl bg-white border border-zinc-200 text-xs font-semibold text-zinc-900"
            >
              <Phone className="w-3.5 h-3.5 text-[#0F6B3E]" />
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
              className="flex-1 inline-flex items-center justify-center gap-1 h-9 rounded-xl bg-zinc-900 text-white text-xs font-bold"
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
