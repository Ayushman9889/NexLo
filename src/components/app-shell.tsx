"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Compass,
  MapPin,
  Heart,
  Store,
  LogIn,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useSavedShops } from "@/components/saved-shops-context";

const NAV_ITEMS = [
  { href: "/", label: "Explore", icon: Compass },
  { href: "/map", label: "Map", icon: MapPin },
  { href: "/saved", label: "Saved", icon: Heart },
  { href: "/partner", label: "For Shops", icon: Store },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { savedIds } = useSavedShops();

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground pb-20 md:pb-0">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-emerald flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-extrabold tracking-tight text-foreground">
                Nex<span className="text-emerald">Lo</span>
              </span>
              <span className="text-[10px] font-medium text-muted hidden sm:block">
                Local Shops · Direct WhatsApp
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const active =
                href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors relative",
                    active
                      ? "bg-emerald-50 text-emerald-700"
                      : "text-slate-600 hover:text-foreground hover:bg-slate-100"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                  {href === "/saved" && savedIds.length > 0 && (
                    <span className="ml-0.5 px-1.5 py-0.5 text-[10px] rounded-full bg-saffron text-white font-bold">
                      {savedIds.length}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/partner/register"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold border border-emerald/30 text-emerald-700 bg-emerald-50/70 hover:bg-emerald-100/70 transition-colors"
            >
              List Your Shop
            </Link>
            <Link
              href="/signin"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-foreground text-white hover:bg-slate-800 transition-colors"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Desktop Footer */}
      <footer className="hidden md:block border-t border-border bg-surface mt-16">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-emerald flex items-center justify-center">
                <MapPin className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-extrabold text-foreground">
                Nex<span className="text-emerald">Lo</span>
              </span>
            </div>
            <p className="text-sm text-muted max-w-md leading-relaxed">
              Helping neighborhood shops compete with 5-minute delivery apps.
              Browse real local products and order directly via WhatsApp or
              call—zero commissions, zero middlemen.
            </p>
            <p className="text-xs text-slate-400 mt-4">
              © {new Date().getFullYear()} NexLo Technologies · Built for Local
              Commerce
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-foreground mb-3">Explore</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <Link href="/" className="hover:text-emerald transition-colors">
                  Discover Shops
                </Link>
              </li>
              <li>
                <Link
                  href="/map"
                  className="hover:text-emerald transition-colors"
                >
                  Nearby Map
                </Link>
              </li>
              <li>
                <Link
                  href="/saved"
                  className="hover:text-emerald transition-colors"
                >
                  Saved Shops
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-foreground mb-3">
              For Shopkeepers
            </h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <Link
                  href="/partner"
                  className="hover:text-emerald transition-colors"
                >
                  Partner with NexLo
                </Link>
              </li>
              <li>
                <Link
                  href="/partner/register"
                  className="hover:text-emerald transition-colors"
                >
                  Register Your Shop
                </Link>
              </li>
              <li>
                <Link
                  href="/partner/dashboard"
                  className="hover:text-emerald transition-colors"
                >
                  Shopkeeper Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </footer>

      {/* Mobile PWA Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-border bg-surface/95 backdrop-blur-md">
        <div className="grid grid-cols-4 h-16">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors relative",
                  active ? "text-emerald" : "text-muted hover:text-foreground"
                )}
              >
                <div className="relative">
                  <Icon className="w-5 h-5" />
                  {href === "/saved" && savedIds.length > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 px-1 min-w-4 h-4 flex items-center justify-center text-[9px] rounded-full bg-saffron text-white font-bold">
                      {savedIds.length}
                    </span>
                  )}
                </div>
                <span>{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
