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
import { svgProductThumb } from "@/lib/placeholder-art";
import type { Product } from "@/types/nexlo";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
      imageUrl: svgProductThumb("🛍️", "#F0FDF4"),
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-emerald text-white flex items-center justify-center">
            <Store className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-foreground">
              {shop.name} — Dashboard
            </h1>
            <p className="text-sm text-muted">
              Manage your products in seconds and share your shop QR code.
            </p>
          </div>
        </div>

        <Link
          href={`/shop/${shop.slug}`}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-surface text-sm font-semibold hover:bg-slate-50 transition-colors"
        >
          <ExternalLink className="w-4 h-4 text-emerald" />
          Preview Customer View
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Quick Add Product + Catalog */}
        <div className="lg:col-span-8 space-y-6">
          <Card className="p-6">
            <h2 className="font-bold text-lg text-foreground mb-4 flex items-center gap-2">
              <Plus className="w-5 h-5 text-emerald" />
              Quick Add Product
            </h2>
            <form
              onSubmit={handleAddProduct}
              className="grid grid-cols-1 sm:grid-cols-12 gap-3"
            >
              <div className="sm:col-span-5">
                <Input
                  placeholder="Product name (e.g. Amul Butter)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="sm:col-span-2">
                <Input
                  type="number"
                  placeholder="Price ₹"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
              </div>
              <div className="sm:col-span-2">
                <Input
                  placeholder="Unit (500g)"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                />
              </div>
              <div className="sm:col-span-3">
                <Button type="submit" className="w-full h-11">
                  Add Item
                </Button>
              </div>
            </form>
            <p className="text-xs text-muted mt-2">
              Category:{" "}
              <button
                type="button"
                onClick={() =>
                  setCategory((c) =>
                    c === "Daily Essentials" ? "Fresh Stock" : "Daily Essentials"
                  )
                }
                className="text-emerald font-semibold underline cursor-pointer"
              >
                {category}
              </button>{" "}
              (tap to switch)
            </p>
          </Card>

          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-lg text-foreground">
                Your Catalog ({products.length})
              </h2>
              <Badge variant="emerald">Tap status to toggle stock</Badge>
            </div>

            <div className="divide-y divide-slate-100">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="py-3 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-12 h-12 rounded-xl object-cover bg-slate-50 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-foreground truncate flex items-center gap-1.5">
                        {product.name}
                        {product.isFreshToday && (
                          <Sparkles className="w-3.5 h-3.5 text-saffron shrink-0" />
                        )}
                      </p>
                      <p className="text-xs text-muted">
                        {product.unit} · ₹{product.price}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleStock(product.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                      product.inStock
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-red-50 text-red-700 border border-red-200"
                    }`}
                  >
                    {product.inStock ? "In Stock" : "Out of Stock"}
                  </button>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Shareable QR Code */}
        <div className="lg:col-span-4 space-y-4">
          <Card className="p-6 text-center space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald uppercase tracking-wide">
              <QrCode className="w-4 h-4" />
              Your Shop QR Code
            </div>
            <h3 className="font-bold text-base text-foreground">
              Print for your counter or share on WhatsApp Status
            </h3>

            <div className="p-4 bg-white rounded-2xl border border-border inline-block mx-auto">
              <QRCodeSVG
                value={shopUrl}
                size={168}
                fgColor="#0F172A"
                bgColor="#FFFFFF"
              />
            </div>

            <p className="text-xs text-muted break-all">{shopUrl}</p>

            <Button
              type="button"
              variant="outline"
              onClick={handleCopy}
              className="w-full"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald" />
                  Link Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Shop Link
                </>
              )}
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
