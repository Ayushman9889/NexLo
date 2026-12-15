export type ShopCategory =
  | "All"
  | "Kirana & Grocery"
  | "Bakery & Sweets"
  | "Pharmacy"
  | "Fruits & Veg"
  | "Electronics & Repair"
  | "Hardware";

export type FulfillmentMode = "delivery" | "pickup";

export interface Product {
  id: string;
  name: string;
  unit: string;
  price: number;
  imageUrl: string;
  category: string;
  inStock: boolean;
  isFreshToday?: boolean;
  keywords?: string[];
}

export interface Shop {
  id: string;
  slug: string;
  name: string;
  ownerName: string;
  category: Exclude<ShopCategory, "All">;
  tagline: string;
  address: string;
  area: string;
  city: string;
  pincode: string;
  distanceMeters: number;
  latitude: number;
  longitude: number;
  phone: string;
  whatsapp: string;
  deliversLocally: boolean;
  deliveryNote: string;
  openingTime: string;
  closingTime: string;
  workingDays: string[];
  servingSince: number;
  isVerified: boolean;
  recommendations: number;
  coverImage: string;
  keywords: string[];
  products: Product[];
}

export interface DailyUpdate {
  id: string;
  shopSlug: string;
  shopName: string;
  area: string;
  title: string;
  badge: string;
  timeAgo: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
