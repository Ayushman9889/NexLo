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
  const [showPreview, setShowPreview] = useState(false);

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-28 lg:pb-16 space-y-10">
      {/* Breadcrumb + Save */}
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-[#111817] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to nearby shops
        </Link>

        <button
          type="button"
          onClick={() => toggleSave(shop.id)}
          aria-label={saved ? "Remove from saved" : "Save shop"}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-stone-200 bg-white text-xs font-semibold text-[#111817] hover:bg-stone-50 transition-colors cursor-pointer"
        >
          <Heart
            className={cn(
              "w-3.5 h-3.5",
              saved ? "fill-red-500 text-red-500" : "text-stone-500"
            )}
          />
          {saved ? "Saved" : "Save store"}
        </button>
      </div>

      {/* Light Editorial Storefront Header */}
      <section className="rounded-3xl bg-white border border-stone-200/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 h-60 sm:h-72 lg:h-auto bg-stone-100">
          <img
            src={shop.coverImage}
            alt={shop.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border",
                  open
                    ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                    : "bg-stone-100 border-stone-200 text-stone-600"
                )}
              >
                <span
                  className={cn(
                    "w-1.5 h-1.5 rounded-full",
                    open ? "bg-emerald-600" : "bg-stone-400"
                  )}
                />
                {open ? "Open now" : "Closed"}
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stone-100 text-stone-700">
                {shop.deliversLocally ? (
                  <>
                    <Truck className="w-3.5 h-3.5 text-[#15803D]" />
                    Local delivery
                  </>
                ) : (
                  <>
                    <Store className="w-3.5 h-3.5 text-orange-600" />
                    Store pickup only
                  </>
                )}
              </span>

              <span className="inline-flex items-center gap-1 text-stone-500 px-1">
                <ThumbsUp className="w-3.5 h-3.5 text-amber-600" />
                {shop.recommendations} neighbor recommendations
              </span>
            </div>

            <div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#111817] flex items-center gap-2">
                <span>{shop.name}</span>
                {shop.isVerified && (
                  <BadgeCheck className="w-6 h-6 text-[#15803D] shrink-0" />
                )}
              </h1>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                {shop.category} · Owner: {shop.ownerName} · Serving{" "}
                {shop.area} since {shop.servingSince}
              </p>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed max-w-2xl">
              {shop.tagline}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
              <div className="rounded-xl bg-[#FAFAF8] border border-stone-200/70 p-3 flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#111817]">
                    {shop.address}, {shop.city}
                  </p>
                  <p className="text-stone-500 mt-0.5 tabular-nums">
                    {formatDistance(shop.distanceMeters)}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-[#FAFAF8] border border-stone-200/70 p-3 flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#111817] tabular-nums">
                    {shop.openingTime} – {shop.closingTime}
                  </p>
                  <p className="text-stone-500 mt-0.5 line-clamp-1">
                    {shop.deliveryNote}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2 border-t border-stone-100">
            <a
              href={`tel:${shop.phone}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-stone-200 bg-white text-[#111817] text-xs font-semibold hover:bg-stone-50 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#15803D]" />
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
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-stone-200 bg-white text-[#111817] text-xs font-semibold hover:bg-stone-50 transition-colors"
            >
              <Navigation className="w-3.5 h-3.5 text-orange-600" />
              Google Maps Directions
            </a>
            <a
              href={buildWhatsAppInquiryUrl(shop.whatsapp, shop.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] text-white text-xs font-semibold hover:bg-emerald-600 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Quick chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Catalog + Order Builder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Catalog (8 cols) */}
        <div className="lg:col-span-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-[#111817]">
                Available in store ({shop.products.length})
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                Tap <strong>+ Add</strong> to prepare a clean WhatsApp list—pay
                the shop directly.
              </p>
            </div>

            <div className="inline-flex rounded-xl border border-stone-200 bg-white p-1">
              {shop.deliversLocally && (
                <button
                  type="button"
                  onClick={() => setMode("delivery")}
                  className={cn(
                    "px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer",
                    mode === "delivery"
                      ? "bg-[#15803D] text-white"
                      : "text-stone-600 hover:text-[#111817]"
                  )}
                >
                  Home delivery
                </button>
              )}
              <button
                type="button"
                onClick={() => setMode("pickup")}
                className={cn(
                  "px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer",
                  mode === "pickup"
                    ? "bg-[#111817] text-white"
                    : "text-stone-600 hover:text-[#111817]"
                )}
              >
                Store pickup
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {shop.products.map((product) => {
              const qty = quantities[product.id] ?? 0;
              return (
                <div
                  key={product.id}
                  className="rounded-2xl bg-white border border-stone-200/80 p-3.5 flex gap-4 items-center hover:border-stone-300 transition-colors"
                >
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-stone-100 shrink-0 border border-black/[0.04]">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    {product.isFreshToday && (
                      <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-orange-600 text-white text-[10px] font-bold">
                        Fresh
                      </span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between h-24 py-0.5">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                        {product.category}
                      </p>
                      <h3 className="font-bold text-sm text-[#111817] truncate mt-0.5">
                        {product.name}
                      </h3>
                      <p className="text-xs text-stone-500">{product.unit}</p>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base font-extrabold text-[#111817] tabular-nums">
                        ₹{product.price}
                      </span>

                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, 1)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50/70 text-[#15803D] text-xs font-bold hover:bg-[#15803D] hover:text-white transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-2 rounded-lg bg-[#15803D] text-white px-2.5 py-1">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, -1)}
                            aria-label="Decrease quantity"
                            className="p-0.5 hover:opacity-80 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-bold min-w-4 text-center tabular-nums">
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

        {/* Right Sidebar: WhatsApp Order Builder + Message Preview + Embedded Map */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl bg-white border border-stone-200/90 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-[#111817]">
                WhatsApp Order List
              </h3>
              <span className="text-xs font-semibold text-[#15803D] bg-emerald-50 px-2.5 py-0.5 rounded-full tabular-nums">
                {totalCount} {totalCount === 1 ? "item" : "items"}
              </span>
            </div>

            {cartItems.length === 0 ? (
              <p className="text-xs text-stone-500 leading-relaxed">
                Tap <strong>+ Add</strong> on any item to build an order list,
                or message {shop.ownerName} directly to ask about uncataloged
                items.
              </p>
            ) : (
              <div className="space-y-2.5 border-t border-stone-100 pt-3">
                {cartItems.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between text-xs"
                  >
                    <span className="text-stone-700 font-medium">
                      {quantity}× {product.name}
                    </span>
                    <span className="font-bold text-[#111817] tabular-nums">
                      ₹{product.price * quantity}
                    </span>
                  </div>
                ))}
                <div className="border-t border-stone-100 pt-2.5 flex items-center justify-between text-sm font-extrabold text-[#111817] tabular-nums">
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
              className="w-full h-10 px-3 rounded-xl border border-stone-200 bg-[#FAFAF8] text-xs outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-700"
            />

            {cartItems.length > 0 && (
              <div>
                <button
                  type="button"
                  onClick={() => setShowPreview((v) => !v)}
                  className="text-[11px] font-semibold text-stone-500 hover:text-[#111817] underline underline-offset-4 cursor-pointer"
                >
                  {showPreview
                    ? "Hide WhatsApp message preview"
                    : "Preview WhatsApp message"}
                </button>

                {showPreview && (
                  <div className="mt-2.5 rounded-xl bg-[#ECE5DD] p-3 text-[11px] text-stone-800 space-y-1 border border-stone-200 font-mono leading-relaxed">
                    <p className="font-bold">
                      Hi {shop.name}, I found your shop on NexLo:
                    </p>
                    {cartItems.map(({ product, quantity }) => (
                      <p key={product.id}>
                        • {quantity}× {product.name} ({product.unit}) — ₹
                        {product.price * quantity}
                      </p>
                    ))}
                    <p className="pt-1 font-bold">Total: ₹{totalAmount}</p>
                    <p>
                      Mode:{" "}
                      {mode === "delivery" ? "Home Delivery" : "Store Pickup"}
                    </p>
                    {customerNote.trim() && <p>Note: {customerNote.trim()}</p>}
                  </div>
                )}
              </div>
            )}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-[#25D366] text-white text-sm font-bold hover:bg-emerald-600 transition-colors shadow-xs"
            >
              <MessageCircle className="w-4 h-4" />
              {totalCount > 0 ? "Send Order on WhatsApp" : "Chat on WhatsApp"}
            </a>

            <p className="text-[11px] text-center text-stone-400">
              No payment gateway · Pay shopkeeper directly
            </p>
          </div>

          {/* Embedded Google Map */}
          <div className="rounded-2xl bg-white border border-stone-200/90 overflow-hidden">
            <div className="h-44 bg-stone-100">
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
                <p className="text-xs font-bold text-[#111817] truncate">
                  {shop.address}
                </p>
                <p className="text-[11px] text-stone-500">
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
                className="px-3 py-1.5 rounded-lg bg-stone-100 text-[#111817] text-xs font-semibold hover:bg-stone-200 transition-colors shrink-0"
              >
                Directions
              </a>
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile Sticky WhatsApp Bar */}
      <div className="lg:hidden fixed bottom-16 inset-x-0 z-40 px-4">
        <div className="rounded-2xl bg-[#111817] text-white p-3.5 shadow-2xl flex items-center justify-between gap-4 border border-stone-800">
          <div>
            {totalCount > 0 ? (
              <>
                <p className="text-[11px] text-stone-300 tabular-nums">
                  {totalCount} {totalCount === 1 ? "item" : "items"} ·{" "}
                  {mode === "delivery" ? "Home delivery" : "Store pickup"}
                </p>
                <p className="text-base font-extrabold tabular-nums">
                  ₹{totalAmount}
                </p>
              </>
            ) : (
              <>
                <p className="text-[11px] text-stone-300">
                  Direct to {shop.ownerName}
                </p>
                <p className="text-sm font-bold">Message on WhatsApp</p>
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
            {totalCount > 0 ? "Order on WhatsApp" : "Chat now"}
          </a>
        </div>
      </div>
    </div>
  );
}
