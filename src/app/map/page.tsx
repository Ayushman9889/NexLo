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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#15803D]">
            Google Maps View
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111817] mt-1">
            Explore nearby shops on the map
          </h1>
        </div>
        <a
          href={buildGoogleMapsDirectionsUrl(
            selectedShop.latitude,
            selectedShop.longitude,
            selectedShop.name
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111817] text-white text-xs font-semibold hover:bg-stone-800 transition-colors"
        >
          <Navigation className="w-3.5 h-3.5 text-emerald-400" />
          Open directions in Google Maps
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Live Embedded Google Map */}
        <div className="lg:col-span-7">
          <div className="relative h-[430px] sm:h-[540px] rounded-3xl overflow-hidden border border-stone-200 bg-stone-100">
            <iframe
              key={selectedShop.id}
              title={`Google Map for ${selectedShop.name}`}
              src={embedMapUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />

            <div className="absolute bottom-4 inset-x-4 bg-white/95 backdrop-blur-xl border border-stone-200 rounded-2xl p-4 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={selectedShop.coverImage}
                  alt={selectedShop.name}
                  className="w-12 h-12 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="font-bold text-sm text-[#111817] truncate">
                      {selectedShop.name}
                    </h2>
                    <span
                      className={cn(
                        "text-[11px] font-semibold",
                        open ? "text-emerald-700" : "text-stone-400"
                      )}
                    >
                      · {open ? "Open" : "Closed"}
                    </span>
                  </div>
                  <p className="text-xs text-stone-500 truncate mt-0.5 tabular-nums">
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
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#25D366] text-white text-xs font-bold hover:bg-emerald-600 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
                <Link
                  href={`/shop/${selectedShop.slug}`}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#111817] text-white text-xs font-bold hover:bg-stone-800 transition-colors"
                >
                  Catalog
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Shop Directory */}
        <div className="lg:col-span-5 space-y-3">
          {MOCK_SHOPS.map((shop) => {
            const isSelected = shop.id === selectedShop.id;
            return (
              <div
                key={shop.id}
                onClick={() => setSelectedShopId(shop.id)}
                className={cn(
                  "rounded-2xl bg-white border p-3.5 cursor-pointer transition-all flex items-center gap-3.5",
                  isSelected
                    ? "border-[#15803D] ring-2 ring-emerald-700/10"
                    : "border-stone-200/80 hover:border-stone-300"
                )}
              >
                <img
                  src={shop.coverImage}
                  alt={shop.name}
                  className="w-20 h-20 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-bold text-sm text-[#111817] truncate">
                        {shop.name}
                      </h3>
                      <p className="text-xs text-stone-500 flex items-center gap-1 tabular-nums">
                        <MapPin className="w-3 h-3 text-[#15803D] shrink-0" />
                        {formatDistance(shop.distanceMeters)} · {shop.area}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-stone-600 shrink-0">
                      {shop.deliversLocally ? (
                        <>
                          <Truck className="w-3 h-3 text-[#15803D]" />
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

                  <div className="flex items-center justify-between text-[11px] pt-1 text-stone-500 tabular-nums">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {shop.openingTime}–{shop.closingTime}
                    </span>
                    <span className="flex items-center gap-1 text-stone-700 font-medium">
                      <Phone className="w-3 h-3 text-[#15803D]" />
                      {shop.phone}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
