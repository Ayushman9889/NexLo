"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, ArrowRight, Store, ImagePlus, LocateFixed, MapPin } from "lucide-react";
import { SHOP_CATEGORIES } from "@/data/mock-shops";
import { useShopsData } from "@/components/shops-data-context";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const registerSchema = z.object({
  ownerName: z.string().min(2, "Owner name is required"),
  shopName: z.string().min(2, "Shop name is required"),
  category: z.string().min(1, "Select a category"),
  tagline: z.string().optional(),
  address: z.string().min(5, "Shop address is required"),
  area: z.string().min(2, "Area / locality is required"),
  city: z.string().min(2, "City is required"),
  pincode: z.string().regex(/^\d{6}$/, "Enter a valid 6-digit pincode"),
  phone: z.string().min(10, "Enter a valid 10-digit mobile number"),
  sameWhatsApp: z.boolean(),
  whatsapp: z.string().optional(),
  deliversLocally: z.boolean(),
  deliveryNote: z.string().optional(),
  openingTime: z.string().min(1, "Opening time is required"),
  closingTime: z.string().min(1, "Closing time is required"),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function PartnerRegisterPage() {
  const { refreshShops } = useShopsData();
  const [workingDays, setWorkingDays] = useState<string[]>(DAYS);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locatingPin, setLocatingPin] = useState(false);
  const [coverImageUrl, setCoverImageUrl] = useState<string>("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [createdShop, setCreatedShop] = useState<{
    name: string;
    slug: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      category: "Kirana & Grocery",
      city: "Bengaluru",
      sameWhatsApp: true,
      deliversLocally: true,
      openingTime: "08:00",
      closingTime: "22:00",
    },
  });

  const sameWhatsApp = watch("sameWhatsApp");
  const deliversLocally = watch("deliversLocally");

  const toggleDay = (day: string) => {
    setWorkingDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handlePinCurrentLocation = () => {
    if (typeof window === "undefined" || !("geolocation" in navigator)) return;
    setLocatingPin(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6)),
        });
        setLocatingPin(false);
      },
      () => {
        setLocatingPin(false);
      },
      { timeout: 6000 }
    );
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    setUploadNotice(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        setUploadNotice(data.error || "Using default category cover photo.");
      } else {
        setCoverImageUrl(data.url);
        setUploadNotice("Shop cover uploaded!");
      }
    } catch {
      setUploadNotice("Using default category cover photo.");
    } finally {
      setUploadingImage(false);
    }
  };

  const onSubmit = async (data: RegisterFormValues) => {
    setSubmitError(null);
    const whatsappNumber = data.sameWhatsApp
      ? data.phone
      : data.whatsapp?.trim() || data.phone;

    try {
      const res = await fetch("/api/shops", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          whatsapp: whatsappNumber,
          workingDays: workingDays.length > 0 ? workingDays : DAYS,
          latitude: coords?.lat,
          longitude: coords?.lng,
          coverImage: coverImageUrl || undefined,
        }),
      });
      const result = await res.json();
      if (!res.ok) {
        setSubmitError(result.error || "Could not register shop");
        return;
      }

      await refreshShops();
      setCreatedShop({ name: result.shop.name, slug: result.shop.slug });
    } catch {
      setSubmitError("Network error while saving your shop.");
    }
  };

  if (createdShop) {
    return (
      <div className="max-w-xl mx-auto px-4 py-12">
        <Card className="p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-[#15803D] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#121714]">
            {createdShop.name} is live on NexLo!
          </h1>
          <p className="text-sm text-[#656B67]">
            Your store is saved in the database. Next, add your products or
            view your live storefront.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              href="/partner/dashboard"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#15803D] text-white text-sm font-semibold hover:bg-[#14532D] transition-colors"
            >
              Go to Store Dashboard
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={`/shop/${createdShop.slug}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#E6E4DD] text-sm font-semibold hover:bg-[#F3F2ED] transition-colors"
            >
              View Live Storefront
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 sm:py-7 space-y-5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#15803D] flex items-center justify-center">
          <Store className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-[#121714]">
            Register Your Local Shop
          </h1>
          <p className="text-sm text-[#656B67]">
            Zero commission · Receive customer orders directly on WhatsApp
          </p>
        </div>
      </div>

      {submitError && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-700">
          {submitError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Card className="p-5 sm:p-6 space-y-4">
          <h2 className="font-bold text-base sm:text-lg text-[#121714]">
            Basic Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#121714] mb-1">
                Owner Full Name *
              </label>
              <Input placeholder="e.g. Rajesh Gupta" {...register("ownerName")} />
              {errors.ownerName && (
                <p className="text-xs text-red-600 mt-1">
                  {errors.ownerName.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#121714] mb-1">
                Shop / Business Name *
              </label>
              <Input
                placeholder="e.g. Gupta Super Kirana"
                {...register("shopName")}
              />
              {errors.shopName && (
                <p className="text-xs text-red-600 mt-1">
                  {errors.shopName.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#121714] mb-1">
                Shop Category *
              </label>
              <select
                {...register("category")}
                className="w-full h-11 rounded-xl border border-black/[0.12] bg-white px-3.5 text-base sm:text-sm outline-none focus:ring-2 focus:ring-[#15803D]/15 focus:border-[#15803D]"
              >
                {SHOP_CATEGORIES.filter((c) => c !== "All").map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#121714] mb-1">
                Shop Cover Photo (optional)
              </label>
              <label className="flex items-center gap-2 h-11 px-3.5 rounded-xl border border-dashed border-black/20 bg-[#FAFAF7] text-xs font-semibold text-[#4A504C] hover:border-[#15803D] cursor-pointer">
                <ImagePlus className="w-4 h-4 text-[#15803D]" />
                <span>
                  {uploadingImage
                    ? "Uploading..."
                    : coverImageUrl
                      ? "Photo uploaded"
                      : "Upload storefront photo"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverUpload}
                  className="hidden"
                />
              </label>
              {uploadNotice && (
                <p className="text-[11px] text-[#656B67] mt-1">{uploadNotice}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#121714] mb-1">
              Short Tagline (optional)
            </label>
            <Input
              placeholder="e.g. Fresh dairy, grains & daily essentials at MRP"
              {...register("tagline")}
            />
          </div>
        </Card>

        <Card className="p-5 sm:p-6 space-y-4">
          <h2 className="font-bold text-base sm:text-lg text-[#121714]">
            Shop Location (for Google Maps)
          </h2>
          <div>
            <label className="block text-xs font-semibold text-[#121714] mb-1">
              Shop No., Building & Street *
            </label>
            <Input
              placeholder="e.g. Shop 14, 12th Main Road"
              {...register("address")}
            />
            {errors.address && (
              <p className="text-xs text-red-600 mt-1">
                {errors.address.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#121714] mb-1">
                Area / Locality *
              </label>
              <Input placeholder="e.g. Indiranagar" {...register("area")} />
              {errors.area && (
                <p className="text-xs text-red-600 mt-1">
                  {errors.area.message}
                </p>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#121714] mb-1">
                City *
              </label>
              <Input placeholder="e.g. Bengaluru" {...register("city")} />
              {errors.city && (
                <p className="text-xs text-red-600 mt-1">
                  {errors.city.message}
                </p>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#121714] mb-1">
                Pincode *
              </label>
              <Input placeholder="560038" {...register("pincode")} />
              {errors.pincode && (
                <p className="text-xs text-red-600 mt-1">
                  {errors.pincode.message}
                </p>
              )}
            </div>
          </div>

          <div className="pt-2 border-t border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs text-[#656B67] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#15803D] shrink-0" />
              {coords ? (
                <span className="font-semibold text-[#121714] tabular-nums">
                  Pinned GPS: {coords.lat}, {coords.lng}
                </span>
              ) : (
                <span>Pin your exact storefront coordinates for Google Maps</span>
              )}
            </div>
            <button
              type="button"
              onClick={handlePinCurrentLocation}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 h-9 rounded-xl bg-emerald-50 border border-emerald-200/80 text-[#15803D] text-xs font-semibold hover:bg-emerald-100/70 transition-colors cursor-pointer shrink-0"
            >
              <LocateFixed className="w-3.5 h-3.5" />
              {locatingPin ? "Capturing GPS..." : coords ? "Update GPS Pin" : "Pin Current Location"}
            </button>
          </div>
        </Card>

        <Card className="p-5 sm:p-6 space-y-4">
          <h2 className="font-bold text-base sm:text-lg text-[#121714]">
            WhatsApp & Fulfillment
          </h2>
          <div>
            <label className="block text-xs font-semibold text-[#121714] mb-1">
              Mobile Number *
            </label>
            <Input type="tel" placeholder="9845011223" {...register("phone")} />
            {errors.phone && (
              <p className="text-xs text-red-600 mt-1">
                {errors.phone.message}
              </p>
            )}
          </div>

          <label className="flex items-center gap-2 text-sm font-medium text-[#121714] cursor-pointer">
            <input
              type="checkbox"
              {...register("sameWhatsApp")}
              className="w-4 h-4 accent-[#15803D]"
            />
            My WhatsApp number for orders is the same as above
          </label>

          {!sameWhatsApp && (
            <div>
              <label className="block text-xs font-semibold text-[#121714] mb-1">
                WhatsApp Order Number
              </label>
              <Input
                type="tel"
                placeholder="Enter WhatsApp number"
                {...register("whatsapp")}
              />
            </div>
          )}

          <div className="pt-2 border-t border-black/[0.06] space-y-3">
            <label className="flex items-center gap-2 text-sm font-medium text-[#121714] cursor-pointer">
              <input
                type="checkbox"
                {...register("deliversLocally")}
                className="w-4 h-4 accent-[#15803D]"
              />
              We offer local home delivery
            </label>

            <div>
              <label className="block text-xs font-semibold text-[#121714] mb-1">
                {deliversLocally
                  ? "Delivery terms (shown to customers)"
                  : "Pickup note (shown to customers)"}
              </label>
              <Input
                placeholder={
                  deliversLocally
                    ? "e.g. Free delivery within 1.5 km above ₹199"
                    : "e.g. Store pickup only · Ready in 10 mins"
                }
                {...register("deliveryNote")}
              />
            </div>
          </div>
        </Card>

        <Card className="p-5 sm:p-6 space-y-4">
          <h2 className="font-bold text-base sm:text-lg text-[#121714]">
            Shop Timings & Working Days
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#121714] mb-1">
                Opening Time
              </label>
              <Input type="time" {...register("openingTime")} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#121714] mb-1">
                Closing Time
              </label>
              <Input type="time" {...register("closingTime")} />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#121714] mb-2">
              Open Days
            </p>
            <div className="flex flex-wrap gap-2">
              {DAYS.map((day) => {
                const active = workingDays.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleDay(day)}
                    className={`px-3.5 min-h-[38px] rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#15803D] text-white border-[#15803D]"
                        : "bg-white text-[#656B67] border-[#E6E4DD]"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>
        </Card>

        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="w-full"
        >
          {isSubmitting
            ? "Saving store to Supabase..."
            : "Complete Registration & Open Dashboard"}
        </Button>
      </form>
    </div>
  );
}
