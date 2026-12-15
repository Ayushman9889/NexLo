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
} from "lucide-react";
import { MOCK_SHOPS } from "@/data/mock-shops";
import {
  buildGoogleMapsDirectionsUrl,
  buildWhatsAppInquiryUrl,
  formatDistance,
} from "@/lib/whatsapp";
import { useIsShopOpen } from "@/lib/use-shop-open";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-foreground">
            Nearby Shops Map
          </h1>
          <p className="text-sm text-muted">
            Tap any local shop pin to view items, order on WhatsApp, or open
            Google Maps directions.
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
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-foreground text-white text-sm font-semibold hover:bg-slate-800 transition-colors"
        >
          <Navigation className="w-4 h-4" />
          Directions in Google Maps
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Neighborhood Map Canvas */}
        <div className="lg:col-span-7 space-y-4">
          <Card className="relative h-[380px] sm:h-[460px] overflow-hidden bg-gradient-to-br from-emerald-50 via-slate-50 to-orange-50 p-6 flex flex-col justify-between">
            {/* Subtle Map Grid */}
            <div
              className="absolute inset-0 opacity-40 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />

            <div className="relative z-10 flex items-center justify-between">
              <Badge variant="dark">Indiranagar · 1.5 km radius</Badge>
              <span className="text-xs font-medium bg-white/90 px-3 py-1 rounded-full border border-border text-slate-600">
                Google Maps Ready
              </span>
            </div>

            {/* Pin Cluster */}
            <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 gap-3 my-auto">
              {MOCK_SHOPS.map((shop) => {
                const isSelected = shop.id === selectedShop.id;
                return (
                  <button
                    key={shop.id}
                    type="button"
                    onClick={() => setSelectedShopId(shop.id)}
                    className={cn(
                      "flex items-center gap-2 p-3 rounded-2xl border text-left transition-all cursor-pointer shadow-xs",
                      isSelected
                        ? "bg-emerald text-white border-emerald-dark scale-[1.03] shadow-md"
                        : "bg-white/95 text-foreground border-border hover:border-emerald"
                    )}
                  >
                    <MapPin
                      className={cn(
                        "w-4 h-4 shrink-0",
                        isSelected ? "text-white" : "text-emerald"
                      )}
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold truncate">{shop.name}</p>
                      <p
                        className={cn(
                          "text-[11px]",
                          isSelected ? "text-emerald-50" : "text-muted"
                        )}
                      >
                        {formatDistance(shop.distanceMeters)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Shop Quick Overlay */}
            <div className="relative z-10 bg-white/95 backdrop-blur-xs border border-border rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-bold text-foreground">
                    {selectedShop.name}
                  </h2>
                  <Badge variant={open ? "emerald" : "danger"}>
                    {open ? "Open" : "Closed"}
                  </Badge>
                </div>
                <p className="text-xs text-muted mt-0.5">
                  {selectedShop.address}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={buildWhatsAppInquiryUrl(
                    selectedShop.whatsapp,
                    selectedShop.name
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-whatsapp text-white text-xs font-semibold hover:bg-emerald transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
                <Link
                  href={`/shop/${selectedShop.slug}`}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-foreground text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
                >
                  Open Shop
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </Card>
        </div>

        {/* Shop List Sidebar */}
        <div className="lg:col-span-5 space-y-3">
          {MOCK_SHOPS.map((shop) => {
            const isSelected = shop.id === selectedShop.id;
            return (
              <Card
                key={shop.id}
                onClick={() => setSelectedShopId(shop.id)}
                className={cn(
                  "p-4 cursor-pointer transition-all",
                  isSelected
                    ? "border-emerald ring-2 ring-emerald/20"
                    : "hover:border-slate-300"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-sm text-foreground">
                      {shop.name}
                    </h3>
                    <p className="text-xs text-muted mt-0.5">
                      {shop.category} · {formatDistance(shop.distanceMeters)}
                    </p>
                  </div>
                  <Badge variant={shop.deliversLocally ? "dark" : "saffron"}>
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

                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-slate-600 flex items-center gap-1">
                    <Phone className="w-3 h-3 text-emerald" />
                    {shop.phone}
                  </span>
                  <Link
                    href={`/shop/${shop.slug}`}
                    className="font-semibold text-emerald hover:underline"
                  >
                    View {shop.products.length} items →
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
