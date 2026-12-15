"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  BadgeCheck,
  ChevronUp,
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
  X,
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
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 pb-28 lg:pb-16 space-y-7 sm:space-y-10">
      {/* Breadcrumb + Save */}
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-[#111817] transition-colors py-1"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to shops
        </Link>

        <button
          type="button"
          onClick={() => toggleSave(shop.id)}
          aria-label={saved ? "Remove from saved" : "Save shop"}
          className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full border border-stone-200 bg-white text-xs font-semibold text-[#111817] hover:bg-stone-50 transition-colors cursor-pointer"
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

      {/* Storefront Header */}
      <section className="rounded-3xl bg-white border border-stone-200/85 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto lg:h-auto bg-stone-100 relative">
          <img
            src={shop.coverImage}
            alt={shop.name}
            className="w-full h-full object-cover"
          />
          <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/[0.05]" />
        </div>

        <div className="lg:col-span-7 p-5 sm:p-8 lg:p-10 flex flex-col justify-between gap-5 sm:gap-6">
          <div className="space-y-3.5 sm:space-y-4">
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
                    Pickup only
                  </>
                )}
              </span>

              <span className="inline-flex items-center gap-1 text-stone-500 px-1 tabular-nums">
                <ThumbsUp className="w-3.5 h-3.5 text-amber-600" />
                {shop.recommendations} neighbors
              </span>
            </div>

            <div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#111817] flex items-center gap-2 leading-tight">
                <span>{shop.name}</span>
                {shop.isVerified && (
                  <BadgeCheck className="w-5 h-5 sm:w-6 sm:h-6 text-[#15803D] shrink-0" />
                )}
              </h1>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                {shop.category} · Owner: {shop.ownerName} · Est.{" "}
                {shop.servingSince}
              </p>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed max-w-2xl">
              {shop.tagline}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-1 text-xs">
              <div className="rounded-xl bg-[#FAFAF8] border border-stone-200/70 p-3 flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                <div className="min-w-0">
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
                <div className="min-w-0">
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

          {/* 3-Column Mobile / Inline Desktop Actions */}
          <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-2 sm:gap-2.5 pt-2 border-t border-stone-100">
            <a
              href={`tel:${shop.phone}`}
              className="inline-flex items-center justify-center gap-1.5 h-10 px-3 sm:px-4 rounded-xl border border-stone-200 bg-white text-[#111817] text-xs font-semibold hover:bg-stone-50 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
              <span className="sm:hidden">Call</span>
              <span className="hidden sm:inline">Call {shop.phone}</span>
            </a>
            <a
              href={buildGoogleMapsDirectionsUrl(
                shop.latitude,
                shop.longitude,
                shop.name
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 h-10 px-3 sm:px-4 rounded-xl border border-stone-200 bg-white text-[#111817] text-xs font-semibold hover:bg-stone-50 transition-colors"
            >
              <Navigation className="w-3.5 h-3.5 text-orange-600 shrink-0" />
              <span>Directions</span>
            </a>
            <a
              href={buildWhatsAppInquiryUrl(shop.whatsapp, shop.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 h-10 px-3 sm:px-4 rounded-xl bg-[#25D366] text-white text-xs font-semibold hover:bg-emerald-600 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span className="sm:hidden">Chat</span>
              <span className="hidden sm:inline">Quick chat</span>
            </a>
          </div>
        </div>
      </section>

      {/* Catalog + Order Builder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Catalog */}
        <div className="lg:col-span-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#111817]">
                Available in store ({shop.products.length})
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                Tap <strong>+ Add</strong> to prepare a clean WhatsApp list—pay
                the shop directly.
              </p>
            </div>

            <div className="inline-flex self-start rounded-xl border border-stone-200 bg-white p-1">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {shop.products.map((product) => {
              const qty = quantities[product.id] ?? 0;
              return (
                <div
                  key={product.id}
                  className="rounded-2xl bg-white border border-stone-200/85 p-3 sm:p-3.5 flex gap-3.5 sm:gap-4 items-center hover:border-stone-300 transition-colors"
                >
                  <div className="relative w-22 h-22 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-stone-100 shrink-0 border border-black/[0.05]">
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

                  <div className="flex-1 min-w-0 flex flex-col justify-between h-22 sm:h-24 py-0.5">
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
                          className="inline-flex items-center gap-1 px-3.5 h-8 rounded-lg border border-emerald-200 bg-emerald-50/70 text-[#15803D] text-xs font-bold hover:bg-[#15803D] hover:text-white transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-2.5 rounded-lg bg-[#15803D] text-white px-2.5 h-8">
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

        {/* Desktop Sidebar + Map */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="hidden lg:block rounded-2xl bg-white border border-stone-200/90 p-5 space-y-4">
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

          {/* Embedded Google Map (Visible on all screen sizes) */}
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

      {/* Mobile Interactive Order Review Bottom Sheet */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <>
            <div
              className="lg:hidden fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px]"
              onClick={() => setMobileDrawerOpen(false)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="lg:hidden fixed inset-x-0 bottom-0 z-50 rounded-t-3xl bg-white border-t border-stone-200 p-5 pb-8 space-y-4 max-h-[82vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-base text-[#111817]">
                    Review WhatsApp Order
                  </h3>
                  <p className="text-xs text-stone-500">
                    {shop.name} ·{" "}
                    {mode === "delivery" ? "Home delivery" : "Store pickup"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="p-2 rounded-full bg-stone-100 text-stone-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="divide-y divide-stone-100">
                {cartItems.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="py-2.5 flex items-center justify-between text-sm"
                  >
                    <span className="font-medium text-stone-800">
                      {quantity}× {product.name}
                    </span>
                    <span className="font-bold text-[#111817] tabular-nums">
                      ₹{product.price * quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-stone-200 text-base font-extrabold tabular-nums">
                <span>Estimated Total</span>
                <span>₹{totalAmount}</span>
              </div>

              <input
                type="text"
                value={customerNote}
                onChange={(e) => setCustomerNote(e.target.value)}
                placeholder="Optional note (address or pickup time)..."
                className="w-full h-11 px-3.5 rounded-xl border border-stone-200 bg-[#FAFAF8] text-base outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-700"
              />

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 h-12 rounded-xl bg-[#25D366] text-white text-sm font-bold hover:bg-emerald-600 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Send Order on WhatsApp
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Sticky WhatsApp Bar */}
      <div className="lg:hidden fixed bottom-[calc(4rem+env(safe-area-inset-bottom)+0.5rem)] inset-x-0 z-40 px-4">
        <div className="rounded-2xl bg-[#111817] text-white p-3 shadow-2xl flex items-center justify-between gap-3 border border-stone-800">
          {totalCount > 0 ? (
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="flex items-center gap-2 text-left min-w-0 cursor-pointer"
            >
              <div>
                <p className="text-[11px] text-stone-300 flex items-center gap-1 tabular-nums">
                  {totalCount} {totalCount === 1 ? "item" : "items"} ·{" "}
                  {mode === "delivery" ? "Delivery" : "Pickup"}
                  <ChevronUp className="w-3.5 h-3.5 text-emerald-400" />
                </p>
                <p className="text-base font-extrabold tabular-nums">
                  ₹{totalAmount}
                </p>
              </div>
            </button>
          ) : (
            <div>
              <p className="text-[11px] text-stone-300">
                Direct to {shop.ownerName}
              </p>
              <p className="text-sm font-bold">Message on WhatsApp</p>
            </div>
          )}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 h-10 rounded-xl bg-[#25D366] text-white text-xs font-bold hover:bg-emerald-600 transition-colors shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            {totalCount > 0 ? "Order on WhatsApp" : "Chat now"}
          </a>
        </div>
      </div>
    </div>
  );
}
