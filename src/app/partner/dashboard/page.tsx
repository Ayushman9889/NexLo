"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import {
  Check,
  Copy,
  ExternalLink,
  ImagePlus,
  Megaphone,
  Plus,
  QrCode,
  Sparkles,
  Store,
} from "lucide-react";
import { MOCK_SHOPS } from "@/data/mock-shops";
import { useShopsData } from "@/components/shops-data-context";
import type { Product, Shop } from "@/types/nexlo";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function subscribeOrigin() {
  return () => undefined;
}

export default function PartnerDashboardPage() {
  const { shops, refreshShops } = useShopsData();
  const origin = useSyncExternalStore(
    subscribeOrigin,
    () => window.location.origin,
    () => "https://nexlo.in"
  );
  const initialShop = shops[0] ?? MOCK_SHOPS[0];
  const [shop, setShop] = useState<Shop>(initialShop);
  const [isDemoFallback, setIsDemoFallback] = useState(
    initialShop.id.startsWith("shop-")
  );
  const [products, setProducts] = useState<Product[]>(initialShop.products);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState("");
  const [category, setCategory] = useState("Daily Essentials");
  const [productImageUrl, setProductImageUrl] = useState("");
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [savingProduct, setSavingProduct] = useState(false);

  const [updateTitle, setUpdateTitle] = useState("");
  const [updateBadge, setUpdateBadge] = useState("Fresh Today");
  const [postingUpdate, setPostingUpdate] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch("/api/shops?mine=1", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.shop) {
          setShop(data.shop);
          setProducts(data.shop.products ?? []);
          setIsDemoFallback(Boolean(data.isDemoFallback));
        }
      })
      .catch(() => undefined);
  }, []);

  const shopUrl = `${origin}/shop/${shop.slug}`;

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    setStatusMessage(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        setStatusMessage(data.error || "Upload failed");
      } else {
        setProductImageUrl(data.url);
        setStatusMessage("Product image uploaded to Supabase Storage.");
      }
    } catch {
      setStatusMessage("Could not upload image.");
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !price.trim()) return;

    setSavingProduct(true);
    setStatusMessage(null);

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shopId: Number(shop.id) || 1,
          name: name.trim(),
          unit: unit.trim() || "1 pc",
          price: Math.max(0, Math.round(Number(price) || 0)),
          category,
          imageUrl: productImageUrl || shop.coverImage,
          isFreshToday: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMessage(data.error || "Failed to save product");
        return;
      }

      setProducts((prev) => [data.product, ...prev]);
      setName("");
      setPrice("");
      setUnit("");
      setProductImageUrl("");
      setStatusMessage(`Added "${data.product.name}" to live catalog!`);
      await refreshShops();
    } catch {
      setStatusMessage("Network error while adding product.");
    } finally {
      setSavingProduct(false);
    }
  };

  const toggleStock = async (product: Product) => {
    const nextInStock = !product.inStock;
    setProducts((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, inStock: nextInStock } : p))
    );

    if (!/^\d+$/.test(product.id)) {
      return;
    }

    try {
      const res = await fetch(`/api/products/${product.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inStock: nextInStock }),
      });
      if (!res.ok) {
        throw new Error("Failed to update stock status");
      }
      await refreshShops();
    } catch {
      // revert on failure
      setProducts((prev) =>
        prev.map((p) =>
          p.id === product.id ? { ...p, inStock: product.inStock } : p
        )
      );
      setStatusMessage("Could not update stock status. Please try again.");
    }
  };

  const handlePostUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!updateTitle.trim()) return;
    setPostingUpdate(true);
    setStatusMessage(null);

    try {
      const res = await fetch("/api/updates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shopId: Number(shop.id) || 1,
          title: updateTitle.trim(),
          badge: updateBadge,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMessage(data.error || "Failed to post update");
        return;
      }
      setUpdateTitle("");
      setStatusMessage("Published today's fresh counter update!");
      await refreshShops();
    } catch {
      setStatusMessage("Network error while posting update.");
    } finally {
      setPostingUpdate(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(shopUrl).catch(() => undefined);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#15803D] text-white flex items-center justify-center">
            <Store className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#121714]">
              {shop.name}
            </h1>
            <p className="text-xs text-[#656B67]">
              {isDemoFallback
                ? "Managing seeded store · Register your own store or sign in to link yours"
                : "Your connected store · Synced with Supabase Postgres"}
            </p>
          </div>
        </div>

        <Link
          href={`/shop/${shop.slug}`}
          className="inline-flex items-center gap-2 px-4 h-9 rounded-full border border-black/[0.1] bg-white text-xs font-semibold text-[#121714] hover:bg-[#F3F2ED] transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5 text-[#15803D]" />
          Preview storefront
        </Link>
      </div>

      {statusMessage && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs font-semibold text-[#15803D]">
          {statusMessage}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-5">
          {/* Quick Add Product */}
          <Card className="p-5 sm:p-6 space-y-3">
            <h2 className="font-bold text-base text-[#121714] flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#15803D]" />
              Quick add product
            </h2>
            <form
              onSubmit={handleAddProduct}
              className="grid grid-cols-2 sm:grid-cols-12 gap-3"
            >
              <div className="col-span-2 sm:col-span-5">
                <Input
                  placeholder="Product name (e.g. Amul Butter)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="col-span-1 sm:col-span-2">
                <Input
                  type="number"
                  placeholder="Price ₹"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
              </div>
              <div className="col-span-1 sm:col-span-2">
                <Input
                  placeholder="Unit (500g)"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                />
              </div>
              <div className="col-span-2 sm:col-span-3">
                <Button
                  type="submit"
                  disabled={savingProduct}
                  className="w-full h-11"
                >
                  {savingProduct ? "Saving..." : "Add item"}
                </Button>
              </div>
            </form>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[#656B67]">
              <span>
                Tag:{" "}
                <button
                  type="button"
                  onClick={() =>
                    setCategory((c) =>
                      c === "Daily Essentials" ? "Fresh Stock" : "Daily Essentials"
                    )
                  }
                  className="text-[#15803D] font-semibold underline underline-offset-4 cursor-pointer"
                >
                  {category}
                </button>
              </span>

              <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#121714] hover:text-[#15803D] cursor-pointer">
                <ImagePlus className="w-4 h-4 text-[#15803D]" />
                <span>
                  {uploadingPhoto
                    ? "Uploading photo..."
                    : productImageUrl
                      ? "Photo attached"
                      : "Attach product photo"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            </div>
          </Card>

          {/* Post Today's Counter Update */}
          <Card className="p-5 sm:p-6 space-y-3">
            <h2 className="font-bold text-base text-[#121714] flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-orange-600" />
              Post today’s fresh counter update
            </h2>
            <form
              onSubmit={handlePostUpdate}
              className="grid grid-cols-1 sm:grid-cols-12 gap-3"
            >
              <div className="sm:col-span-7">
                <Input
                  placeholder='e.g. "Fresh jalebi & samosas ready till 8 PM!"'
                  value={updateTitle}
                  onChange={(e) => setUpdateTitle(e.target.value)}
                  required
                />
              </div>
              <div className="sm:col-span-3">
                <select
                  value={updateBadge}
                  onChange={(e) => setUpdateBadge(e.target.value)}
                  className="w-full h-11 rounded-xl border border-black/[0.12] bg-white px-3 text-base sm:text-sm outline-none focus:border-[#15803D]"
                >
                  <option value="Fresh Today">Fresh Today</option>
                  <option value="Fresh Batch">Fresh Batch</option>
                  <option value="Local Deal">Local Deal</option>
                  <option value="Free Delivery">Free Delivery</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <Button
                  type="submit"
                  variant="saffron"
                  disabled={postingUpdate}
                  className="w-full h-11"
                >
                  {postingUpdate ? "..." : "Post"}
                </Button>
              </div>
            </form>
          </Card>

          {/* Live Catalog */}
          <Card className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-base text-[#121714] tabular-nums">
                Catalog items ({products.length})
              </h2>
              <span className="text-xs text-[#656B67]">
                Tap status to toggle stock in DB
              </span>
            </div>

            <div className="divide-y divide-black/[0.06]">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-12 h-12 rounded-xl object-cover bg-zinc-100 shrink-0 ring-1 ring-black/[0.05]"
                    />
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-[#121714] truncate flex items-center gap-1.5">
                        {product.name}
                        {product.isFreshToday && (
                          <Sparkles className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                        )}
                      </p>
                      <p className="text-xs text-[#656B67] tabular-nums">
                        {product.unit} · ₹{product.price}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleStock(product)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                      product.inStock
                        ? "bg-emerald-50 text-[#15803D] border border-emerald-200"
                        : "bg-red-50 text-red-700 border border-red-200"
                    }`}
                  >
                    {product.inStock ? "In stock" : "Out of stock"}
                  </button>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Shareable QR Code */}
        <div className="lg:col-span-4">
          <Card className="p-6 text-center space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803D]">
              <QrCode className="w-4 h-4" />
              Printable Shop QR
            </div>
            <h3 className="font-bold text-base text-[#121714]">
              Display at your counter or share on WhatsApp Status
            </h3>

            <div className="p-4 bg-white rounded-2xl border border-black/[0.08] inline-block mx-auto">
              <QRCodeSVG
                value={shopUrl}
                size={168}
                fgColor="#121714"
                bgColor="#FFFFFF"
              />
            </div>

            <p className="text-xs text-[#656B67] break-all">{shopUrl}</p>

            <Button
              type="button"
              variant="outline"
              onClick={handleCopy}
              className="w-full"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#15803D]" />
                  Copied link
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy shop link
                </>
              )}
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
