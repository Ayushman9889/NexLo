import type { Metadata, Viewport } from "next";
import {
  Inter,
  Plus_Jakarta_Sans,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";
import { PwaRegister } from "@/components/pwa-register";
import { SavedShopsProvider } from "@/components/saved-shops-context";
import { LocationProvider } from "@/components/location-context";
import { AppShell } from "@/components/app-shell";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "NexLo — Local Shops, Direct on WhatsApp",
    template: "%s | NexLo",
  },
  description:
    "Discover neighborhood stores near you, browse real products, and order directly via WhatsApp or call—zero commissions, zero middlemen.",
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
  themeColor: "#15803D",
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
      className={`${inter.variable} ${jakarta.variable} ${instrument.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-emerald-100 selection:text-emerald-900">
        <PwaRegister />
        <LocationProvider>
          <SavedShopsProvider>
            <AppShell>{children}</AppShell>
          </SavedShopsProvider>
        </LocationProvider>
      </body>
    </html>
  );
}
