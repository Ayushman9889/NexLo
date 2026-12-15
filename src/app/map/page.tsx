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
  ArrowRight,
  Clock,
} from "lucide-react";
import { MOCK_SHOPS } from "@/data/mock-shops";
import {
  buildGoogleMapsDirectionsUrl,
  buildWhatsAppInquiryUrl,
  formatDistance,
} from "@/lib/whatsapp";
import { useIsShopOpen } from "@/lib/use-shop-open";
import { Badge } from "@/components/ui/badge";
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Nearby Shops on Google Maps
          </h1>
          <p className="text-sm text-slate-500">
            Select any neighborhood shop to preview its exact pin, call, order
            on WhatsApp, or launch turn-by-turn directions.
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
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors shadow-xs"
        >
          <Navigation className="w-4 h-4 text-emerald-400" />
          Get Directions
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Live Embedded Google Map + Floating Selected Card */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative h-[420px] sm:h-[520px] rounded-3xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
            <iframe
              key={selectedShop.id}
              title={`Google Map for ${selectedShop.name}`}
              src={embedMapUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />

            {/* Selected Shop Floating Overlay */}
            <div className="absolute bottom-4 inset-x-4 bg-white/95 backdrop-blur-xl border border-slate-200 rounded-2xl p-4 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={selectedShop.coverImage}
                  alt={selectedShop.name}
                  className="w-14 h-14 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="font-bold text-sm sm:text-base text-slate-900 truncate">
                      {selectedShop.name}
                    </h2>
                    <Badge variant={open ? "emerald" : "danger"}>
                      {open ? "Open" : "Closed"}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-500 truncate mt-0.5">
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
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors"
                >
                  Open Shop
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Shop Directory Sidebar */}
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
                    ? "border-emerald-500 ring-2 ring-emerald-500/15 shadow-sm"
                    : "border-slate-200 hover:border-slate-300"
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
                      <h3 className="font-bold text-sm text-slate-900 truncate">
                        {shop.name}
                      </h3>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-emerald-600 shrink-0" />
                        {formatDistance(shop.distanceMeters)} · {shop.area}
                      </p>
                    </div>
                    <Badge variant={shop.deliversLocally ? "emerald" : "saffron"}>
                      {shop.deliversLocally ? (
                        <>
                          <Truck className="w-3 h-3" />
                          Delivers
                        </>
                      ) : (
                        <>
                          <Store className="w-3 h-3" />
                          Pickup
                        </>
                      )}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {shop.openingTime}–{shop.closingTime}
                    </span>
                    <span className="text-slate-700 font-medium flex items-center gap-1">
                      <Phone className="w-3 h-3 text-emerald-600" />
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
