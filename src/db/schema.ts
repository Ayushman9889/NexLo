import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  doublePrecision,
  timestamp,
} from "drizzle-orm/pg-core";

export const shops = pgTable("shops", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  ownerName: text("owner_name").notNull(),
  category: text("category").notNull(),
  tagline: text("tagline").notNull(),
  address: text("address").notNull(),
  area: text("area").notNull(),
  city: text("city").notNull(),
  pincode: text("pincode").notNull(),
  latitude: doublePrecision("latitude").notNull(),
  longitude: doublePrecision("longitude").notNull(),
  phone: text("phone").notNull(),
  whatsapp: text("whatsapp").notNull(),
  deliversLocally: boolean("delivers_locally").default(true).notNull(),
  deliveryNote: text("delivery_note"),
  openingTime: text("opening_time").notNull(),
  closingTime: text("closing_time").notNull(),
  workingDays: text("working_days").array().notNull(),
  servingSince: integer("serving_since"),
  isVerified: boolean("is_verified").default(false).notNull(),
  recommendations: integer("recommendations").default(0).notNull(),
  coverImage: text("cover_image").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  shopId: integer("shop_id")
    .references(() => shops.id, { onDelete: "cascade" })
    .notNull(),
  name: text("name").notNull(),
  unit: text("unit").notNull(),
  price: integer("price").notNull(),
  imageUrl: text("image_url").notNull(),
  category: text("category").notNull(),
  inStock: boolean("in_stock").default(true).notNull(),
  isFreshToday: boolean("is_fresh_today").default(false).notNull(),
});

export const dailyUpdates = pgTable("daily_updates", {
  id: serial("id").primaryKey(),
  shopId: integer("shop_id")
    .references(() => shops.id, { onDelete: "cascade" })
    .notNull(),
  title: text("title").notNull(),
  badge: text("badge").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
