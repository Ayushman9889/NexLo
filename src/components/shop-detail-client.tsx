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
  buildGoogleMapsEmbedUrl,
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

  const productCategories = useMemo(() => {
    const unique = Array.from(new Set(shop.products.map((p) => p.category)));
    return ["All", ...unique];
  }, [shop.products]);

  const [activeProductCat, setActiveProductCat] = useState("All");
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [mode, setMode] = useState<FulfillmentMode>(
    shop.deliversLocally ? "delivery" : "pickup"
  );
  const [customerNote, setCustomerNote] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const visibleProducts = useMemo(() => {
    if (activeProductCat === "All") return shop.products;
    return shop.products.filter((p) => p.category === activeProductCat);
  }, [shop.products, activeProductCat]);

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

  const embedMapUrl = buildGoogleMapsEmbedUrl(
    shop.latitude,
    shop.longitude,
    shop.name
  );

  const whatsappPreview =
    cartItems.length > 0 ? (
      <div>
        <button
          type="button"
          onClick={() => setShowPreview((v) => !v)}
          className="text-xs sm:text-[11px] font-semibold text-zinc-500 hover:text-zinc-900 underline underline-offset-4 cursor-pointer"
        >
          {showPreview
            ? "Hide WhatsApp message preview"
            : "Preview WhatsApp message"}
        </button>

        {showPreview && (
          <div className="mt-2 rounded-xl bg-[#ECE5DD] p-3 text-[11px] text-zinc-800 space-y-1 font-mono leading-relaxed">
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
              Mode: {mode === "delivery" ? "Home Delivery" : "Store Pickup"}
            </p>
            {customerNote.trim() && <p>Note: {customerNote.trim()}</p>}
          </div>
        )}
      </div>
    ) : null;

  return (
    <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 pb-36 lg:pb-12">
      {/* Banner Photo + Overlapping Storefront Sheet */}
      <div className="relative">
        <div className="h-44 sm:h-60 sm:mt-4 sm:rounded-3xl overflow-hidden bg-zinc-100 relative">
          <img
            src={shop.coverImage}
            alt={shop.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/25" />

          <div className="absolute top-3.5 inset-x-4 flex items-center justify-between">
            <Link
              href="/"
              className="w-9 h-9 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center text-zinc-900 shadow-sm hover:scale-105 transition-transform"
              aria-label="Back to shops"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => toggleSave(shop.id)}
              aria-label={saved ? "Remove from saved" : "Save shop"}
              className="w-9 h-9 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center shadow-sm hover:scale-105 transition-transform cursor-pointer"
            >
              <Heart
                className={cn(
                  "w-4 h-4 transition-colors",
                  saved ? "fill-red-500 text-red-500" : "text-zinc-800"
                )}
              />
            </button>
          </div>
        </div>

        {/* Overlapping Storefront Info Sheet */}
        <div className="relative -mt-6 mx-3 sm:mx-6 rounded-2xl card-surface p-4 sm:p-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full",
                    open
                      ? "bg-emerald-50 text-[#15803D]"
                      : "bg-[#F3F2ED] text-zinc-500"
                  )}
                >
                  <span
                    className={cn(
                      "w-1.5 h-1.5 rounded-full",
                      open ? "bg-emerald-600" : "bg-zinc-400"
                    )}
                  />
                  {open ? "Open now" : "Closed"}
                </span>

                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F7F7F5] text-zinc-700">
                  {shop.deliversLocally ? (
                    <>
                      <Truck className="w-3 h-3 text-[#15803D]" />
                      Home delivery
                    </>
                  ) : (
                    <>
                      <Store className="w-3 h-3 text-orange-600" />
                      Store pickup only
                    </>
                  )}
                </span>

                <span className="inline-flex items-center gap-1 text-zinc-600 tabular-nums">
                  <ThumbsUp className="w-3 h-3 text-amber-600" />
                  {shop.recommendations}
                </span>
              </div>

              <h1 className="text-xl sm:text-3xl font-extrabold text-[#121714] flex items-center gap-2">
                <span>{shop.name}</span>
                {shop.isVerified && (
                  <BadgeCheck className="w-5 h-5 text-[#15803D] shrink-0" />
                )}
              </h1>

              <p className="text-xs sm:text-sm text-[#4A504C]">
                {shop.category} · {shop.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#656B67] pt-1 tabular-nums">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#15803D]" />
                  {shop.address} ({formatDistance(shop.distanceMeters)})
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-orange-600" />
                  {shop.openingTime}–{shop.closingTime}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 sm:flex gap-2 shrink-0">
              <a
                href={`tel:${shop.phone}`}
                className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-xl border border-black/[0.1] bg-white text-[#121714] text-xs font-semibold hover:bg-[#F3F2ED] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#15803D]" />
                Call
              </a>
              <a
                href={buildGoogleMapsDirectionsUrl(
                  shop.latitude,
                  shop.longitude,
                  shop.name
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-xl border border-black/[0.1] bg-white text-[#121714] text-xs font-semibold hover:bg-[#F3F2ED] transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-orange-600" />
                Directions
              </a>
              <a
                href={buildWhatsAppInquiryUrl(shop.whatsapp, shop.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-xl bg-[#25D366] text-white text-xs font-bold hover:bg-[#1EBE5D] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Chat
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="px-4 sm:px-0 pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Menu Catalog */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold text-zinc-900">
              Menu & products ({visibleProducts.length})
            </h2>

            <div className="inline-flex self-start rounded-xl bg-[#F3F2ED] p-1">
              {shop.deliversLocally && (
                <button
                  type="button"
                  onClick={() => setMode("delivery")}
                  className={cn(
                    "px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer",
                    mode === "delivery"
                      ? "bg-[#15803D] text-white shadow-xs"
                      : "text-[#656B67] hover:text-[#121714]"
                  )}
                >
                  Home delivery
                </button>
              )}
              <button
                type="button"
                onClick={() => setMode("pickup")}
                className={cn(
                  "px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer",
                  mode === "pickup"
                    ? "bg-[#121714] text-white shadow-xs"
                    : "text-[#656B67] hover:text-[#121714]"
                )}
              >
                Store pickup
              </button>
            </div>
          </div>

          {productCategories.length > 2 && (
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {productCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveProductCat(cat)}
                  className={cn(
                    "px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap",
                    activeProductCat === cat
                      ? "bg-zinc-900 text-white"
                      : "bg-[#F4F4F2] text-zinc-600 hover:bg-zinc-200/70"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {visibleProducts.map((product) => {
              const qty = quantities[product.id] ?? 0;
              return (
                <div
                  key={product.id}
                  className="rounded-2xl card-surface p-3 flex gap-3.5 items-center"
                >
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-zinc-100 shrink-0 ring-1 ring-black/[0.06]">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    {product.isFreshToday && (
                      <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-orange-600 text-white text-[9px] font-bold">
                        Fresh
                      </span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between h-20 py-0.5">
                    <div>
                      <h3 className="font-bold text-[13px] sm:text-sm text-[#121714] truncate">
                        {product.name}
                      </h3>
                      <p className="text-[11px] text-[#656B67]">
                        {product.unit} · {product.category}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm sm:text-base font-extrabold text-[#121714] tabular-nums">
                        ₹{product.price}
                      </span>

                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, 1)}
                          className="inline-flex items-center gap-1 px-3 h-8 rounded-lg bg-emerald-50 border border-emerald-200/70 text-[#15803D] text-xs font-bold hover:bg-[#15803D] hover:text-white transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-2 rounded-lg bg-[#15803D] text-white px-2 h-8">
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

        {/* Sticky Sidebar + Embedded Google Map */}
        <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
          <div className="hidden lg:block rounded-2xl card-surface p-5 space-y-3.5">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-zinc-900">
                WhatsApp Order List
              </h3>
              <span className="text-[11px] font-semibold text-[#0F6B3E] bg-emerald-50 px-2.5 py-0.5 rounded-full tabular-nums">
                {totalCount} {totalCount === 1 ? "item" : "items"}
              </span>
            </div>

            {cartItems.length === 0 ? (
              <p className="text-xs text-zinc-500 leading-relaxed">
                Tap <strong>+ Add</strong> on products to generate an instant
                WhatsApp order message for {shop.ownerName}.
              </p>
            ) : (
              <div className="space-y-2 border-t border-zinc-100 pt-3">
                {cartItems.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between text-xs"
                  >
                    <span className="text-zinc-700 font-medium">
                      {quantity}× {product.name}
                    </span>
                    <span className="font-bold text-zinc-900 tabular-nums">
                      ₹{product.price * quantity}
                    </span>
                  </div>
                ))}
                <div className="border-t border-zinc-100 pt-2 flex items-center justify-between text-sm font-extrabold text-zinc-900 tabular-nums">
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
              className="w-full h-9 px-3 rounded-xl border border-zinc-200 bg-[#F7F7F5] text-xs outline-none focus:bg-white focus:border-[#0F6B3E]"
            />

            {whatsappPreview}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 h-10 rounded-xl bg-[#25D366] text-white text-xs font-bold hover:bg-[#1EBE5D] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              {totalCount > 0 ? "Send Order on WhatsApp" : "Chat on WhatsApp"}
            </a>

            <p className="text-[11px] text-center text-zinc-400">
              {shop.deliveryNote}
            </p>
          </div>

          <div className="rounded-2xl card-surface overflow-hidden relative isolate z-0">
            <div className="h-40 bg-zinc-100 relative z-0">
              <iframe
                title={`Map for ${shop.name}`}
                src={embedMapUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className={cn(
                  "w-full h-full border-0 relative z-0",
                  mobileDrawerOpen && "max-lg:hidden"
                )}
              />
            </div>
            <div className="p-3.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-bold text-zinc-900 truncate">
                  {shop.address}
                </p>
                <p className="text-[11px] text-zinc-500">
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
                className="px-3 py-1.5 rounded-lg bg-[#F4F4F2] text-zinc-900 text-xs font-semibold hover:bg-zinc-200 transition-colors shrink-0"
              >
                Directions
              </a>
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile Order Drawer */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <>
            <div
              className="lg:hidden fixed inset-0 z-[60] bg-black/40 backdrop-blur-[2px] [transform:translateZ(0)]"
              onClick={() => setMobileDrawerOpen(false)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="lg:hidden fixed inset-x-0 bottom-0 z-[70] rounded-t-3xl bg-white border-t border-zinc-200 shadow-2xl p-5 pb-8 space-y-4 max-h-[85vh] overflow-y-auto [transform:translateZ(0)]"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-base text-zinc-900">
                    Review WhatsApp Order
                  </h3>
                  <p className="text-xs text-zinc-500">
                    {shop.name} ·{" "}
                    {mode === "delivery" ? "Home delivery" : "Store pickup"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="p-2 rounded-full bg-zinc-100 text-zinc-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="divide-y divide-zinc-100">
                {cartItems.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="py-2.5 flex items-center justify-between text-sm"
                  >
                    <span className="font-medium text-zinc-800">
                      {quantity}× {product.name}
                    </span>
                    <span className="font-bold text-zinc-900 tabular-nums">
                      ₹{product.price * quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-zinc-200 text-base font-extrabold tabular-nums">
                <span>Estimated Total</span>
                <span>₹{totalAmount}</span>
              </div>

              <input
                type="text"
                value={customerNote}
                onChange={(e) => setCustomerNote(e.target.value)}
                placeholder="Optional note (address or pickup time)..."
                className="w-full h-11 px-3.5 rounded-xl border border-zinc-200 bg-[#F7F7F5] text-base outline-none focus:bg-white focus:border-[#0F6B3E]"
              />

              {whatsappPreview}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 h-12 rounded-xl bg-[#25D366] text-white text-sm font-bold hover:bg-[#1EBE5D] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Send Order on WhatsApp
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Sticky WhatsApp Bar */}
      <div className="lg:hidden fixed bottom-[calc(3.75rem+env(safe-area-inset-bottom)+0.5rem)] md:bottom-4 inset-x-0 z-50 px-4 [transform:translateZ(0)]">
        <div className="rounded-2xl bg-zinc-900 text-white p-3 shadow-2xl flex items-center justify-between gap-3">
          {totalCount > 0 ? (
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="flex items-center gap-2 text-left min-w-0 cursor-pointer"
            >
              <div>
                <p className="text-[11px] text-zinc-300 flex items-center gap-1 tabular-nums">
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
              <p className="text-[11px] text-zinc-300">
                Direct to {shop.ownerName}
              </p>
              <p className="text-sm font-bold">Message on WhatsApp</p>
            </div>
          )}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 h-10 rounded-xl bg-[#25D366] text-white text-xs font-bold hover:bg-[#1EBE5D] transition-colors shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            {totalCount > 0 ? "Order on WhatsApp" : "Chat now"}
          </a>
        </div>
      </div>
    </div>
  );
}
