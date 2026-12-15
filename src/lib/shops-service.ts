import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { dailyUpdates, products, shops } from "@/db/schema";
import { DAILY_UPDATES, MOCK_SHOPS } from "@/data/mock-shops";
import type { DailyUpdate, Product, Shop, ShopCategory } from "@/types/nexlo";

function formatRelativeTime(date: Date): string {
  const diffMinutes = Math.max(
    1,
    Math.floor((Date.now() - date.getTime()) / 60000)
  );
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${Math.floor(diffHours / 24)}d ago`;
}

function mapProductRow(row: typeof products.$inferSelect): Product {
  return {
    id: String(row.id),
    name: row.name,
    unit: row.unit,
    price: row.price,
    imageUrl: row.imageUrl,
    category: row.category,
    inStock: row.inStock,
    isFreshToday: row.isFreshToday,
    keywords: row.keywords ?? [],
  };
}

function mapShopRow(
  row: typeof shops.$inferSelect,
  shopProducts: Product[]
): Shop {
  return {
    id: String(row.id),
    slug: row.slug,
    name: row.name,
    ownerName: row.ownerName,
    category: row.category as Exclude<ShopCategory, "All">,
    tagline: row.tagline,
    address: row.address,
    area: row.area,
    city: row.city,
    pincode: row.pincode,
    distanceMeters: row.distanceMeters,
    latitude: row.latitude,
    longitude: row.longitude,
    phone: row.phone,
    whatsapp: row.whatsapp,
    deliversLocally: row.deliversLocally,
    deliveryNote: row.deliveryNote,
    openingTime: row.openingTime,
    closingTime: row.closingTime,
    workingDays: row.workingDays,
    servingSince: row.servingSince,
    isVerified: row.isVerified,
    recommendations: row.recommendations,
    coverImage: row.coverImage,
    keywords: row.keywords ?? [],
    products: shopProducts,
  };
}

export async function getLiveShops(): Promise<Shop[]> {
  try {
    const shopRows = await db.select().from(shops);
    if (shopRows.length === 0) return MOCK_SHOPS;

    const productRows = await db.select().from(products);
    const byShop = new Map<number, Product[]>();
    for (const row of productRows) {
      const list = byShop.get(row.shopId) ?? [];
      list.push(mapProductRow(row));
      byShop.set(row.shopId, list);
    }

    return shopRows.map((s) => mapShopRow(s, byShop.get(s.id) ?? []));
  } catch {
    return MOCK_SHOPS;
  }
}

export async function getLiveShopBySlug(slug: string): Promise<Shop | null> {
  try {
    const [shopRow] = await db
      .select()
      .from(shops)
      .where(eq(shops.slug, slug))
      .limit(1);

    if (!shopRow) {
      return MOCK_SHOPS.find((s) => s.slug === slug) ?? null;
    }

    const productRows = await db
      .select()
      .from(products)
      .where(eq(products.shopId, shopRow.id));

    return mapShopRow(shopRow, productRows.map(mapProductRow));
  } catch {
    return MOCK_SHOPS.find((s) => s.slug === slug) ?? null;
  }
}

export async function getLiveDailyUpdates(): Promise<DailyUpdate[]> {
  try {
    const rows = await db
      .select({
        id: dailyUpdates.id,
        title: dailyUpdates.title,
        badge: dailyUpdates.badge,
        createdAt: dailyUpdates.createdAt,
        shopSlug: shops.slug,
        shopName: shops.name,
        area: shops.area,
      })
      .from(dailyUpdates)
      .innerJoin(shops, eq(dailyUpdates.shopId, shops.id))
      .orderBy(desc(dailyUpdates.createdAt))
      .limit(8);

    if (rows.length === 0) return DAILY_UPDATES;

    return rows.map((r) => ({
      id: String(r.id),
      shopSlug: r.shopSlug,
      shopName: r.shopName,
      area: r.area,
      title: r.title,
      badge: r.badge,
      timeAgo: formatRelativeTime(r.createdAt),
    }));
  } catch {
    return DAILY_UPDATES;
  }
}

export async function getOwnerOrFirstShop(ownerUserId?: string) {
  try {
    if (ownerUserId) {
      const [owned] = await db
        .select()
        .from(shops)
        .where(eq(shops.ownerUserId, ownerUserId))
        .limit(1);
      if (owned) {
        const productRows = await db
          .select()
          .from(products)
          .where(eq(products.shopId, owned.id));
        return {
          shop: mapShopRow(owned, productRows.map(mapProductRow)),
          isDemoFallback: false,
        };
      }
    }

    const all = await getLiveShops();
    return {
      shop: all[0] ?? MOCK_SHOPS[0],
      isDemoFallback: true,
    };
  } catch {
    return { shop: MOCK_SHOPS[0], isDemoFallback: true };
  }
}
