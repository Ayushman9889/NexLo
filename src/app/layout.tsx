import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { PwaRegister } from "@/components/pwa-register";
import { SavedShopsProvider } from "@/components/saved-shops-context";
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
    default: "NexLo — Discover & Order from Local Shops Near You",
    template: "%s | NexLo",
  },
  description:
    "Support your neighborhood shops. Browse local products, check live stock & delivery options, and order directly on WhatsApp or call—zero commissions.",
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
  themeColor: "#16A34A",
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
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <PwaRegister />
        <SavedShopsProvider>
          <AppShell>{children}</AppShell>
        </SavedShopsProvider>
      </body>
    </html>
  );
}
