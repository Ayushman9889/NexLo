import type { CartItem, FulfillmentMode } from "@/types/nexlo";

export function formatPhoneForWhatsApp(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function buildWhatsAppOrderUrl(params: {
  whatsapp: string;
  shopName: string;
  items: CartItem[];
  mode: FulfillmentMode;
  customerNote?: string;
}): string {
  const { whatsapp, shopName, items, mode, customerNote } = params;
  const number = formatPhoneForWhatsApp(whatsapp);

  const lines = items.map(
    ({ product, quantity }) =>
      `• ${quantity}x ${product.name} (${product.unit}) — ₹${product.price * quantity}`
  );
  const total = items.reduce(
    (sum, { product, quantity }) => sum + product.price * quantity,
    0
  );

  const modeLabel =
    mode === "delivery"
      ? "Home Delivery"
      : "Store Pickup (I'll collect from shop)";

  const messageParts = [
    `Hi *${shopName}*, I found your shop on *NexLo* and would like to order:`,
    "",
    ...lines,
    "",
    `*Estimated Total:* ₹${total}`,
    `*Fulfillment:* ${modeLabel}`,
  ];

  if (customerNote?.trim()) {
    messageParts.push(`*Note:* ${customerNote.trim()}`);
  }

  return `https://wa.me/${number}?text=${encodeURIComponent(
    messageParts.join("\n")
  )}`;
}

export function buildWhatsAppInquiryUrl(whatsapp: string, shopName: string): string {
  const number = formatPhoneForWhatsApp(whatsapp);
  const text = `Hi ${shopName}, I found your shop on NexLo! Is this item currently available?`;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export function buildGoogleMapsDirectionsUrl(
  latitude: number,
  longitude: number,
  shopName: string
): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}&query=${encodeURIComponent(
    shopName
  )}`;
}

export function buildGoogleMapsEmbedUrl(
  latitude: number,
  longitude: number,
  shopName?: string
): string {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  if (apiKey) {
    const q = shopName
      ? `${encodeURIComponent(shopName)}@${latitude},${longitude}`
      : `${latitude},${longitude}`;
    return `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${q}&zoom=16`;
  }
  return `https://maps.google.com/maps?q=${latitude},${longitude}&z=16&output=embed`;
}

export function formatDistance(meters: number): string {
  if (meters < 1000) return `${meters}m away`;
  return `${(meters / 1000).toFixed(1)} km away`;
}

export function isShopOpenNow(
  openingTime: string,
  closingTime: string,
  workingDays: string[]
): boolean {
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const now = new Date();
  const today = dayNames[now.getDay()];

  if (!workingDays.includes(today)) return false;

  const [openH, openM] = openingTime.split(":").map(Number);
  const [closeH, closeM] = closingTime.split(":").map(Number);
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const openMinutes = openH * 60 + openM;
  const closeMinutes = closeH * 60 + closeM;

  return currentMinutes >= openMinutes && currentMinutes <= closeMinutes;
}
