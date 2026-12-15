"use client";

import React, { useState } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import {
  Check,
  Copy,
  ExternalLink,
  Plus,
  QrCode,
  Sparkles,
  Store,
} from "lucide-react";
import { MOCK_SHOPS } from "@/data/mock-shops";
import type { Product } from "@/types/nexlo";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function PartnerDashboardPage() {
  const shop = MOCK_SHOPS[0];
  const [products, setProducts] = useState<Product[]>(shop.products);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState("");
  const [category, setCategory] = useState("Daily Essentials");
  const [copied, setCopied] = useState(false);

  const shopUrl = `https://nexlo.in/shop/${shop.slug}`;

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !price.trim()) return;

    const newProduct: Product = {
      id: `p-${Date.now()}`,
      name: name.trim(),
      unit: unit.trim() || "1 pc",
      price: Number(price) || 0,
      imageUrl: shop.coverImage,
      category,
      inStock: true,
      isFreshToday: true,
    };

    setProducts((prev) => [newProduct, ...prev]);
    setName("");
    setPrice("");
    setUnit("");
  };

  const toggleStock = (id: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, inStock: !p.inStock } : p))
    );
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(shopUrl).catch(() => undefined);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7 space-y-5 sm:space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#15803D] text-white flex items-center justify-center">
            <Store className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#15803D]">
              Store Dashboard
            </p>
            <h1 className="text-2xl font-extrabold text-[#111817]">
              {shop.name}
            </h1>
          </div>
        </div>

        <Link
          href={`/shop/${shop.slug}`}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-stone-200 bg-white text-xs font-semibold text-[#111817] hover:bg-stone-50 transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5 text-[#15803D]" />
          Preview customer storefront
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Quick Add + Catalog */}
        <div className="lg:col-span-8 space-y-6">
          <Card className="p-6">
            <h2 className="font-bold text-base text-[#111817] mb-4 flex items-center gap-2">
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
                <Button type="submit" className="w-full h-11">
                  Add item
                </Button>
              </div>
            </form>
            <p className="text-xs text-stone-500 mt-2.5">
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
              </button>{" "}
              (tap to toggle)
            </p>
          </Card>

          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-base text-[#111817] tabular-nums">
                Catalog items ({products.length})
              </h2>
              <span className="text-xs text-stone-500">
                Tap status to toggle availability
              </span>
            </div>

            <div className="divide-y divide-stone-100">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-12 h-12 rounded-xl object-cover bg-stone-100 shrink-0 border border-black/[0.05]"
                    />
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-[#111817] truncate flex items-center gap-1.5">
                        {product.name}
                        {product.isFreshToday && (
                          <Sparkles className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                        )}
                      </p>
                      <p className="text-xs text-stone-500 tabular-nums">
                        {product.unit} · ₹{product.price}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleStock(product.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                      product.inStock
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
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
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#15803D] uppercase tracking-wider">
              <QrCode className="w-4 h-4" />
              Printable Shop QR
            </div>
            <h3 className="font-bold text-base text-[#111817]">
              Display at your counter or share on WhatsApp Status
            </h3>

            <div className="p-4 bg-white rounded-2xl border border-stone-200 inline-block mx-auto">
              <QRCodeSVG
                value={shopUrl}
                size={168}
                fgColor="#111817"
                bgColor="#FFFFFF"
              />
            </div>

            <p className="text-xs text-stone-500 break-all">{shopUrl}</p>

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
