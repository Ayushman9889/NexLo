import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NexLo — Local Shops & WhatsApp Ordering",
    short_name: "NexLo",
    description:
      "Discover neighborhood shops near you, browse real products, and order directly via WhatsApp or call with zero commissions.",
    start_url: "/",
    display: "standalone",
    background_color: "#F8FAFC",
    theme_color: "#16A34A",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/icons/icon-192.svg",
        sizes: "192x192",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.svg",
        sizes: "512x512",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  };
}
