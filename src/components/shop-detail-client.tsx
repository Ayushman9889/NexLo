"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  Clock,
  Heart,
  MapPin,
  MessageCircle,
  Minus,
  Navigation,
  Phone,
  Plus,
  Sparkles,
  Store,
  ThumbsUp,
  Truck,
} from "lucide-react";
import type { CartItem, FulfillmentMode, Shop } from "@/types/nexlo";
import {
  buildGoogleMapsDirectionsUrl,
  buildWhatsAppInquiryUrl,
  buildWhatsAppOrderUrl,
  formatDistance,
} from "@/lib/whatsapp";
import { useIsShopOpen } from "@/lib/use-shop-open";
import { useSavedShops } from "@/components/saved-shops-context";
import { cn } from "@/lib/utils";

export function ShopDetailClient({ shop }: { shop: Shop }) {
  const { isSaved, toggleSave } = useSavedShops();
  const saved = isSaved(shop.id);
  const open = useIsShopOpen(
    shop.openingTime,
    shop.closingTime,
    shop.workingDays
  );

  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [mode, setMode] = useState<FulfillmentMode>(
    shop.deliversLocally ? "delivery" : "pickup"
  );
  const [customerNote, setCustomerNote] = useState("");

  const updateQuantity = (productId: string, delta: number) => {
    setQuantities((prev) => {
      const nextQty = Math.max(0, (prev[productId] ?? 0) + delta);
      if (nextQty === 0) {
        const rest = { ...prev };
        delete rest[productId];
        return rest;
      }
      return { ...prev, [productId]: nextQty };
    });
  };

  const cartItems: CartItem[] = useMemo(() => {
    return shop.products
      .filter((p) => (quantities[p.id] ?? 0) > 0)
      .map((product) => ({ product, quantity: quantities[product.id] }));
  }, [shop.products, quantities]);

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const whatsappUrl =
    cartItems.length > 0
      ? buildWhatsAppOrderUrl({
          whatsapp: shop.whatsapp,
          shopName: shop.name,
          items: cartItems,
          mode,
          customerNote,
        })
      : buildWhatsAppInquiryUrl(shop.whatsapp, shop.name);

  const embedMapUrl = `https://maps.google.com/maps?q=${shop.latitude},${shop.longitude}&z=16&output=embed`;

  return (
    <div className="pb-28 lg:pb-12">
      {/* Full-Width Storefront Hero */}
      <section className="relative bg-slate-950 overflow-hidden">
        <img
          src={shop.coverImage}
          alt={shop.name}
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/40" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white text-xs font-semibold hover:bg-white/20 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              All Shops
            </Link>

            <button
              type="button"
              onClick={() => toggleSave(shop.id)}
              aria-label={saved ? "Remove from saved" : "Save shop"}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white text-xs font-semibold hover:bg-white/20 transition-colors cursor-pointer"
            >
              <Heart
                className={cn(
                  "w-4 h-4",
                  saved ? "fill-red-500 text-red-500" : "text-white"
                )}
              />
              {saved ? "Saved" : "Save Shop"}
            </button>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold",
                    open
                      ? "bg-emerald-500 text-white"
                      : "bg-red-500/90 text-white"
                  )}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  {open ? "Open Now" : "Closed"}
                </span>

                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold",
                    shop.deliversLocally
                      ? "bg-white text-slate-900"
                      : "bg-orange-500 text-white"
                  )}
                >
                  {shop.deliversLocally ? (
                    <>
                      <Truck className="w-3.5 h-3.5 text-emerald-600" />
                      Home Delivery Available
                    </>
                  ) : (
                    <>
                      <Store className="w-3.5 h-3.5" />
                      Store Pickup Only
                    </>
                  )}
                </span>

                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/15 text-amber-300 text-xs font-semibold backdrop-blur-xs">
                  <ThumbsUp className="w-3.5 h-3.5" />
                  {shop.recommendations} neighbor recommendations
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-2.5">
                <span>{shop.name}</span>
                {shop.isVerified && (
                  <BadgeCheck className="w-6 h-6 text-emerald-400 shrink-0" />
                )}
              </h1>

              <p className="text-sm sm:text-base text-slate-200">
                {shop.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  {shop.address}, {shop.city} ({formatDistance(shop.distanceMeters)})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-orange-400" />
                  {shop.openingTime} – {shop.closingTime} · Owner: {shop.ownerName}
                </span>
              </div>
            </div>

            {/* Primary Contact CTA Cluster */}
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href={`tel:${shop.phone}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 text-white text-sm font-semibold hover:bg-white/25 transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                Call {shop.phone}
              </a>
              <a
                href={buildGoogleMapsDirectionsUrl(
                  shop.latitude,
                  shop.longitude,
                  shop.name
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-900 text-sm font-bold hover:bg-slate-100 transition-colors"
              >
                <Navigation className="w-4 h-4 text-emerald-600" />
                Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Storefront Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Product Catalog (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Shop Catalog ({shop.products.length})
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Tap <strong>+ Add</strong> to build your WhatsApp order list—zero
                online payment required.
              </p>
            </div>

            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs">
              {shop.deliversLocally && (
                <button
                  type="button"
                  onClick={() => setMode("delivery")}
                  className={cn(
                    "px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer",
                    mode === "delivery"
                      ? "bg-emerald-600 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  Home Delivery
                </button>
              )}
              <button
                type="button"
                onClick={() => setMode("pickup")}
                className={cn(
                  "px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer",
                  mode === "pickup"
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:text-slate-900"
                )}
              >
                Store Pickup
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {shop.products.map((product) => {
              const qty = quantities[product.id] ?? 0;
              return (
                <div
                  key={product.id}
                  className="rounded-2xl bg-white border border-slate-200/80 p-3.5 flex gap-4 items-center hover:shadow-md transition-all"
                >
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    {product.isFreshToday && (
                      <span className="absolute top-1.5 left-1.5 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-orange-500 text-white text-[10px] font-bold">
                        <Sparkles className="w-2.5 h-2.5" />
                        Fresh
                      </span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between h-24 py-0.5">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                        {product.category}
                      </p>
                      <h3 className="font-bold text-sm text-slate-900 truncate">
                        {product.name}
                      </h3>
                      <p className="text-xs text-slate-500">{product.unit}</p>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base font-extrabold text-slate-900">
                        ₹{product.price}
                      </span>

                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, 1)}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 text-white px-2.5 py-1 shadow-xs">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, -1)}
                            aria-label="Decrease quantity"
                            className="p-0.5 hover:opacity-80 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-bold min-w-4 text-center">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, 1)}
                            aria-label="Increase quantity"
                            className="p-0.5 hover:opacity-80 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Sidebar: WhatsApp Order Summary + Embedded Google Map */}
        <aside className="lg:col-span-4 space-y-5">
          {/* Desktop Order List Card */}
          <div className="rounded-3xl bg-white border border-slate-200 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-slate-900">
                Your WhatsApp Order List
              </h3>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                {totalCount} {totalCount === 1 ? "item" : "items"}
              </span>
            </div>

            {cartItems.length === 0 ? (
              <p className="text-xs text-slate-500 leading-relaxed py-2">
                Add items from the catalog to generate a ready-to-send WhatsApp
                message, or start a direct chat with {shop.ownerName}.
              </p>
            ) : (
              <div className="space-y-2.5 border-t border-slate-100 pt-3">
                {cartItems.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between text-xs"
                  >
                    <span className="font-medium text-slate-700">
                      {quantity}x {product.name}
                    </span>
                    <span className="font-bold text-slate-900">
                      ₹{product.price * quantity}
                    </span>
                  </div>
                ))}
                <div className="border-t border-slate-100 pt-2.5 flex items-center justify-between text-sm font-extrabold text-slate-900">
                  <span>Estimated Total</span>
                  <span>₹{totalAmount}</span>
                </div>
              </div>
            )}

            <input
              type="text"
              value={customerNote}
              onChange={(e) => setCustomerNote(e.target.value)}
              placeholder="Optional note (address or pickup time)..."
              className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 text-xs outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
            />

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-[#25D366] text-white text-sm font-bold hover:bg-emerald-600 transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              {totalCount > 0 ? "Send Order on WhatsApp" : "Chat on WhatsApp"}
            </a>

            <p className="text-[11px] text-center text-slate-400">
              {shop.deliveryNote}
            </p>
          </div>

          {/* Embedded Google Map */}
          <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xs">
            <div className="h-48 bg-slate-100">
              <iframe
                title={`Map for ${shop.name}`}
                src={embedMapUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
            <div className="p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 truncate">
                  {shop.address}
                </p>
                <p className="text-[11px] text-slate-500">
                  {shop.area}, {shop.city} · {shop.pincode}
                </p>
              </div>
              <a
                href={buildGoogleMapsDirectionsUrl(
                  shop.latitude,
                  shop.longitude,
                  shop.name
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold hover:bg-slate-200 transition-colors shrink-0"
              >
                Open Map
              </a>
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile Sticky WhatsApp Bar */}
      <div className="lg:hidden fixed bottom-16 inset-x-0 z-40 px-4">
        <div className="rounded-2xl bg-slate-900 text-white p-3.5 shadow-2xl flex items-center justify-between gap-4 border border-slate-800">
          <div>
            {totalCount > 0 ? (
              <>
                <p className="text-[11px] text-slate-300">
                  {totalCount} {totalCount === 1 ? "item" : "items"} ·{" "}
                  {mode === "delivery" ? "Home Delivery" : "Store Pickup"}
                </p>
                <p className="text-base font-extrabold">₹{totalAmount}</p>
              </>
            ) : (
              <>
                <p className="text-[11px] text-slate-300">
                  Direct to {shop.ownerName}
                </p>
                <p className="text-sm font-bold">Ask on WhatsApp</p>
              </>
            )}
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] text-white text-xs font-bold hover:bg-emerald-600 transition-colors shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            {totalCount > 0 ? "Order on WhatsApp" : "Chat Now"}
          </a>
        </div>
      </div>
    </div>
  );
}
