import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { PwaRegister } from "@/components/pwa-register";
import { AuthProvider } from "@/components/auth-context";
import { ShopsDataProvider } from "@/components/shops-data-context";
import { SavedShopsProvider } from "@/components/saved-shops-context";
import { LocationProvider } from "@/components/location-context";
import { SearchProvider } from "@/components/search-context";
import { AppShell } from "@/components/app-shell";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "NexLo — Local Shops, Direct on WhatsApp",
    template: "%s | NexLo",
  },
  description:
    "Discover neighborhood stores near you, browse real products, and order directly via WhatsApp or call—zero commissions.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "NexLo",
  },
  icons: {
    icon: "/icons/icon-192.svg",
    apple: "/icons/icon-192.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0F6B3E",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-emerald-100 selection:text-emerald-950">
        <PwaRegister />
        <AuthProvider>
          <ShopsDataProvider>
            <LocationProvider>
              <SearchProvider>
                <SavedShopsProvider>
                  <AppShell>{children}</AppShell>
                </SavedShopsProvider>
              </SearchProvider>
            </LocationProvider>
          </ShopsDataProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
