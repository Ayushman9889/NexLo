import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MOCK_SHOPS } from "@/data/mock-shops";
import { getLiveShopBySlug } from "@/lib/shops-service";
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
  const shop = await getLiveShopBySlug(slug);
  if (!shop) return { title: "Shop Not Found" };

  return {
    title: `${shop.name} (${shop.area})`,
    description: `${shop.tagline} Order directly via WhatsApp or call on NexLo.`,
  };
}

async function ShopContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const shop = await getLiveShopBySlug(slug);

  if (!shop) {
    notFound();
  }

  return <ShopDetailClient shop={shop} />;
}

export default function ShopDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="h-56 rounded-3xl bg-zinc-200/70 animate-pulse" />
        </div>
      }
    >
      <ShopContent params={params} />
    </Suspense>
  );
}
