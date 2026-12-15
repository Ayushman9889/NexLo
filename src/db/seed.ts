import { count } from "drizzle-orm";
import { db } from "./index";
import { dailyUpdates, products, shops } from "./schema";
import { DAILY_UPDATES, MOCK_SHOPS } from "../data/mock-shops";

async function seed() {
  const [{ total }] = await db.select({ total: count() }).from(shops);
  if (total > 0) {
    console.log(`Database already has ${total} shops. Skipping seed.`);
    process.exit(0);
  }

  const slugToId = new Map<string, number>();

  for (const shop of MOCK_SHOPS) {
    const [inserted] = await db
      .insert(shops)
      .values({
        slug: shop.slug,
        name: shop.name,
        ownerName: shop.ownerName,
        category: shop.category,
        tagline: shop.tagline,
        address: shop.address,
        area: shop.area,
        city: shop.city,
        pincode: shop.pincode,
        distanceMeters: shop.distanceMeters,
        latitude: shop.latitude,
        longitude: shop.longitude,
        phone: shop.phone,
        whatsapp: shop.whatsapp,
        deliversLocally: shop.deliversLocally,
        deliveryNote: shop.deliveryNote,
        openingTime: shop.openingTime,
        closingTime: shop.closingTime,
        workingDays: shop.workingDays,
        servingSince: shop.servingSince,
        isVerified: shop.isVerified,
        recommendations: shop.recommendations,
        coverImage: shop.coverImage,
        keywords: shop.keywords,
      })
      .returning({ id: shops.id });

    slugToId.set(shop.slug, inserted.id);

    if (shop.products.length > 0) {
      await db.insert(products).values(
        shop.products.map((p) => ({
          shopId: inserted.id,
          name: p.name,
          unit: p.unit,
          price: p.price,
          imageUrl: p.imageUrl,
          category: p.category,
          inStock: p.inStock,
          isFreshToday: Boolean(p.isFreshToday),
          keywords: p.keywords ?? [],
        }))
      );
    }
  }

  for (const update of DAILY_UPDATES) {
    const shopId = slugToId.get(update.shopSlug);
    if (!shopId) continue;
    await db.insert(dailyUpdates).values({
      shopId,
      title: update.title,
      badge: update.badge,
    });
  }

  console.log(`Seeded ${MOCK_SHOPS.length} shops, products, and daily updates.`);
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
