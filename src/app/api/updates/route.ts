import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { dailyUpdates } from "@/db/schema";

const createUpdateSchema = z.object({
  shopId: z.number().int().positive(),
  title: z.string().min(4).max(120),
  badge: z.string().min(2).max(24).default("Fresh Today"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = createUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please write an update (4–120 characters)" },
        { status: 400 }
      );
    }

    const [created] = await db
      .insert(dailyUpdates)
      .values({
        shopId: parsed.data.shopId,
        title: parsed.data.title,
        badge: parsed.data.badge,
      })
      .returning();

    return NextResponse.json({ update: created }, { status: 201 });
  } catch (err) {
    console.error("POST /api/updates error:", err);
    return NextResponse.json(
      { error: "Failed to post daily update" },
      { status: 500 }
    );
  }
}
