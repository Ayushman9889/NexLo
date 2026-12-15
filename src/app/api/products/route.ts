import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { products } from "@/db/schema";

const createProductSchema = z.object({
  shopId: z.number().int().positive(),
  name: z.string().min(1),
  unit: z.string().min(1).default("1 pc"),
  price: z.number().int().nonnegative(),
  category: z.string().min(1).default("Daily Essentials"),
  imageUrl: z.string().min(1),
  isFreshToday: z.boolean().default(true),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = createProductSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid product data" },
        { status: 400 }
      );
    }

    const [created] = await db
      .insert(products)
      .values({
        shopId: parsed.data.shopId,
        name: parsed.data.name,
        unit: parsed.data.unit,
        price: parsed.data.price,
        category: parsed.data.category,
        imageUrl: parsed.data.imageUrl,
        inStock: true,
        isFreshToday: parsed.data.isFreshToday,
        keywords: [parsed.data.name.toLowerCase(), parsed.data.category.toLowerCase()],
      })
      .returning();

    return NextResponse.json(
      {
        product: {
          id: String(created.id),
          name: created.name,
          unit: created.unit,
          price: created.price,
          imageUrl: created.imageUrl,
          category: created.category,
          inStock: created.inStock,
          isFreshToday: created.isFreshToday,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/products error:", err);
    return NextResponse.json(
      { error: "Failed to add product" },
      { status: 500 }
    );
  }
}
