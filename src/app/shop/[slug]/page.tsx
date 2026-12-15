import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getShopBySlug, MOCK_SHOPS } from "@/data/mock-shops";
import { ShopDetailClient } from "@/components/shop-detail-client";

export function generateStaticParams() {
  return MOCK_SHOPS.map((shop) => ({ slug: shop.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const shop = getShopBySlug(slug);
  if (!shop) return { title: "Shop Not Found" };

  return {
    title: `${shop.name} (${shop.area})`,
    description: `${shop.tagline} Order directly via WhatsApp or call on NexLo.`,
  };
}

export default async function ShopDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const shop = getShopBySlug(slug);

  if (!shop) {
    notFound();
  }

  return <ShopDetailClient shop={shop} />;
}
