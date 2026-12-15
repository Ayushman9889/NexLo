import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { shops } from "@/db/schema";
import { createClient } from "@/lib/supabase/server";
import {
  getLiveDailyUpdates,
  getLiveShops,
  getOwnerOrFirstShop,
} from "@/lib/shops-service";

const CATEGORY_COVER: Record<string, string> = {
  "Kirana & Grocery": "/images/shop-kirana.jpg",
  "Bakery & Sweets": "/images/shop-bakery.jpg",
  Pharmacy: "/images/shop-pharmacy.jpg",
  "Fruits & Veg": "/images/shop-produce.jpg",
  "Electronics & Repair": "/images/shop-electronics.jpg",
  Hardware: "/images/shop-hardware.jpg",
};

const createShopSchema = z.object({
  ownerName: z.string().min(2),
  shopName: z.string().min(2),
  category: z.string().min(1),
  tagline: z.string().optional(),
  address: z.string().min(5),
  area: z.string().min(2),
  city: z.string().min(2),
  pincode: z.string().regex(/^\d{6}$/),
  phone: z.string().min(10),
  whatsapp: z.string().min(10),
  deliversLocally: z.boolean(),
  deliveryNote: z.string().optional(),
  openingTime: z.string().min(1),
  closingTime: z.string().min(1),
  workingDays: z.array(z.string()).min(1),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  coverImage: z.string().optional(),
});

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  if (searchParams.get("mine") === "1") {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    const ownerResult = await getOwnerOrFirstShop(user?.id);
    return NextResponse.json(ownerResult);
  }

  const [liveShops, liveUpdates] = await Promise.all([
    getLiveShops(),
    getLiveDailyUpdates(),
  ]);

  return NextResponse.json({ shops: liveShops, updates: liveUpdates });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = createShopSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid shop registration fields", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const data = parsed.data;
    const baseSlug = slugify(data.shopName) || "local-shop";
    const uniqueSlug = `${baseSlug}-${Date.now().toString().slice(-4)}`;

    const [created] = await db
      .insert(shops)
      .values({
        ownerUserId: user?.id ?? null,
        slug: uniqueSlug,
        name: data.shopName,
        ownerName: data.ownerName,
        category: data.category,
        tagline:
          data.tagline?.trim() ||
          `${data.category} serving ${data.area}, ${data.city}. Order directly on WhatsApp.`,
        address: data.address,
        area: data.area,
        city: data.city,
        pincode: data.pincode,
        distanceMeters: 420,
        latitude: data.latitude ?? 12.9716,
        longitude: data.longitude ?? 77.6412,
        phone: data.phone,
        whatsapp: data.whatsapp,
        deliversLocally: data.deliversLocally,
        deliveryNote:
          data.deliveryNote?.trim() ||
          (data.deliversLocally
            ? "Local home delivery available"
            : "Store pickup only"),
        openingTime: data.openingTime,
        closingTime: data.closingTime,
        workingDays: data.workingDays,
        servingSince: new Date().getFullYear(),
        isVerified: Boolean(user),
        recommendations: 1,
        coverImage:
          data.coverImage?.trim() ||
          CATEGORY_COVER[data.category] ||
          "/images/shop-kirana.jpg",
        keywords: [
          data.shopName.toLowerCase(),
          data.category.toLowerCase(),
          data.area.toLowerCase(),
        ],
      })
      .returning();

    return NextResponse.json({ shop: created }, { status: 201 });
  } catch (err) {
    console.error("POST /api/shops error:", err);
    return NextResponse.json(
      { error: "Failed to save shop to database" },
      { status: 500 }
    );
  }
}
