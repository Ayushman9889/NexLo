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
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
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

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6 pb-32">
      {/* Back Link */}
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to nearby shops
      </Link>

      {/* Shop Header Card */}
      <Card className="overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 h-56 md:h-auto bg-slate-100 relative">
            <img
              src={shop.coverImage}
              alt={shop.name}
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={() => toggleSave(shop.id)}
              aria-label={saved ? "Remove from saved" : "Save shop"}
              className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center shadow-sm cursor-pointer"
            >
              <Heart
                className={cn(
                  "w-5 h-5",
                  saved ? "fill-red-500 text-red-500" : "text-slate-600"
                )}
              />
            </button>
          </div>

          <div className="md:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={open ? "emerald" : "danger"}>
                  {open ? "Open Now" : "Closed"}
                </Badge>
                <Badge variant={shop.deliversLocally ? "dark" : "saffron"}>
                  {shop.deliversLocally ? (
                    <>
                      <Truck className="w-3 h-3" />
                      Home Delivery Available
                    </>
                  ) : (
                    <>
                      <Store className="w-3 h-3" />
                      Store Pickup Only
                    </>
                  )}
                </Badge>
                <Badge variant="amber">
                  <ThumbsUp className="w-3 h-3" />
                  {shop.recommendations} Neighbor Recommendations
                </Badge>
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground flex items-center gap-2">
                  <span>{shop.name}</span>
                  {shop.isVerified && (
                    <BadgeCheck className="w-6 h-6 text-emerald shrink-0" />
                  )}
                </h1>
                <p className="text-sm text-muted mt-1">
                  {shop.category} · Owner: {shop.ownerName} · Serving since{" "}
                  {shop.servingSince}
                </p>
              </div>

              <p className="text-sm text-slate-700">{shop.tagline}</p>

              <div className="rounded-xl bg-slate-50 border border-border p-3 text-xs space-y-1.5">
                <div className="flex items-center gap-2 text-foreground font-medium">
                  <MapPin className="w-4 h-4 text-emerald shrink-0" />
                  <span>
                    {shop.address}, {shop.city} ({formatDistance(shop.distanceMeters)})
                  </span>
                </div>
                <div className="flex items-center gap-2 text-muted">
                  <Clock className="w-4 h-4 text-saffron shrink-0" />
                  <span>
                    {shop.openingTime} – {shop.closingTime} ·{" "}
                    {shop.deliveryNote}
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Contact Actions */}
            <div className="flex flex-wrap gap-2.5">
              <a
                href={`tel:${shop.phone}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-surface text-foreground text-sm font-semibold hover:bg-slate-50 transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald" />
                Call Shop
              </a>
              <a
                href={buildGoogleMapsDirectionsUrl(
                  shop.latitude,
                  shop.longitude,
                  shop.name
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-surface text-foreground text-sm font-semibold hover:bg-slate-50 transition-colors"
              >
                <Navigation className="w-4 h-4 text-saffron" />
                Google Maps Directions
              </a>
              <a
                href={buildWhatsAppInquiryUrl(shop.whatsapp, shop.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-whatsapp text-white text-sm font-semibold hover:bg-emerald transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Quick Chat
              </a>
            </div>
          </div>
        </div>
      </Card>

      {/* Product Catalog + WhatsApp List Builder */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-foreground">
              Available Products ({shop.products.length})
            </h2>
            <p className="text-xs text-muted">
              Tap <strong>+ Add</strong> to build your order list and send it
              directly to {shop.ownerName} on WhatsApp—no payment needed here.
            </p>
          </div>

          {/* Fulfillment Selector */}
          <div className="inline-flex rounded-xl border border-border bg-surface p-1">
            {shop.deliversLocally && (
              <button
                type="button"
                onClick={() => setMode("delivery")}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer",
                  mode === "delivery"
                    ? "bg-emerald text-white"
                    : "text-muted hover:text-foreground"
                )}
              >
                Home Delivery
              </button>
            )}
            <button
              type="button"
              onClick={() => setMode("pickup")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer",
                mode === "pickup"
                  ? "bg-foreground text-white"
                  : "text-muted hover:text-foreground"
              )}
            >
              Store Pickup
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {shop.products.map((product) => {
            const qty = quantities[product.id] ?? 0;
            return (
              <Card key={product.id} className="p-3.5 flex flex-col justify-between gap-3">
                <div>
                  <div className="relative h-36 rounded-xl overflow-hidden bg-slate-50 mb-3">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    {product.isFreshToday && (
                      <Badge
                        variant="saffron"
                        className="absolute top-2 left-2"
                      >
                        Fresh Today
                      </Badge>
                    )}
                  </div>
                  <p className="text-[11px] font-semibold text-muted uppercase tracking-wide">
                    {product.category}
                  </p>
                  <h3 className="font-bold text-sm text-foreground mt-0.5 line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-xs text-muted">{product.unit}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <span className="text-base font-extrabold text-foreground">
                    ₹{product.price}
                  </span>

                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, 1)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald/30 text-emerald-700 text-xs font-bold hover:bg-emerald hover:text-white transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-2 rounded-xl bg-emerald text-white px-2 py-1">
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
              </Card>
            );
          })}
        </div>

        {totalCount > 0 && (
          <Card className="p-4">
            <label
              htmlFor="order-note"
              className="block text-xs font-semibold text-foreground mb-1.5"
            >
              Optional note for {shop.ownerName} (e.g., delivery address or
              pickup time)
            </label>
            <input
              id="order-note"
              type="text"
              value={customerNote}
              onChange={(e) => setCustomerNote(e.target.value)}
              placeholder="e.g. Near 12th Main gate, or I will pick up in 15 mins"
              className="w-full h-10 px-3 rounded-xl border border-border bg-background text-sm outline-none focus:ring-2 focus:ring-emerald/30 focus:border-emerald"
            />
          </Card>
        )}
      </section>

      {/* Sticky Bottom WhatsApp Order Bar */}
      <div className="fixed bottom-16 md:bottom-4 inset-x-0 z-40 px-4">
        <div className="max-w-3xl mx-auto rounded-2xl bg-foreground text-white p-3.5 shadow-xl flex items-center justify-between gap-4 border border-slate-800">
          <div>
            {totalCount > 0 ? (
              <>
                <p className="text-xs text-slate-300">
                  {totalCount} {totalCount === 1 ? "item" : "items"} ·{" "}
                  {mode === "delivery" ? "Home Delivery" : "Store Pickup"}
                </p>
                <p className="text-base font-extrabold">
                  Est. Total: ₹{totalAmount}
                </p>
              </>
            ) : (
              <>
                <p className="text-xs text-slate-300">
                  Need something not listed?
                </p>
                <p className="text-sm font-bold">
                  Ask {shop.name} directly on WhatsApp
                </p>
              </>
            )}
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-whatsapp text-white text-sm font-bold hover:bg-emerald transition-colors shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            {totalCount > 0 ? "Order on WhatsApp" : "Chat on WhatsApp"}
          </a>
        </div>
      </div>
    </div>
  );
}
