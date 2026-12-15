"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Compass,
  MapPin,
  Heart,
  Store,
  ArrowUpRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useSavedShops } from "@/components/saved-shops-context";

const NAV_ITEMS = [
  { href: "/", label: "Explore", icon: Compass },
  { href: "/map", label: "Nearby Map", icon: MapPin },
  { href: "/saved", label: "Saved", icon: Heart },
  { href: "/partner", label: "For Shops", icon: Store },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { savedIds } = useSavedShops();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 pb-20 md:pb-0">
      {/* Modern Glass Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-extrabold tracking-tight text-slate-900">
                Nex<span className="text-emerald-600">Lo</span>
              </span>
              <span className="text-[10px] font-medium text-slate-500 hidden sm:block tracking-wide">
                NEIGHBORHOOD COMMERCE
              </span>
            </div>
          </Link>

          {/* Desktop Center Nav */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-2xl border border-slate-200/60">
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const active =
                href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-sm font-semibold transition-all relative",
                    active
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  <Icon
                    className={cn(
                      "w-4 h-4",
                      active ? "text-emerald-600" : "text-slate-500"
                    )}
                  />
                  <span>{label}</span>
                  {href === "/saved" && savedIds.length > 0 && (
                    <span className="ml-0.5 px-1.5 py-0.5 text-[10px] leading-none rounded-full bg-orange-500 text-white font-bold">
                      {savedIds.length}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/partner/register"
              className="hidden sm:inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-sm font-semibold text-emerald-700 hover:bg-emerald-50 transition-colors"
            >
              List Your Shop
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/signin"
              className="inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors shadow-xs"
            >
              Sign In
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Modern Footer */}
      <footer className="hidden md:block border-t border-slate-200 bg-white mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <span className="text-xl font-extrabold text-slate-900">
                  Nex<span className="text-emerald-600">Lo</span>
                </span>
              </div>
              <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
                Empowering neighborhood shops to compete with quick-commerce
                apps. Discover real products nearby and order directly via
                WhatsApp or call—zero commissions.
              </p>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Shoppers
              </h4>
              <ul className="space-y-2.5 text-sm font-medium text-slate-600">
                <li>
                  <Link href="/" className="hover:text-emerald-600 transition-colors">
                    Explore Shops
                  </Link>
                </li>
                <li>
                  <Link href="/map" className="hover:text-emerald-600 transition-colors">
                    Nearby Map
                  </Link>
                </li>
                <li>
                  <Link href="/saved" className="hover:text-emerald-600 transition-colors">
                    Saved Stores
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Shopkeepers
              </h4>
              <ul className="space-y-2.5 text-sm font-medium text-slate-600">
                <li>
                  <Link href="/partner" className="hover:text-emerald-600 transition-colors">
                    Why Partner with NexLo
                  </Link>
                </li>
                <li>
                  <Link href="/partner/register" className="hover:text-emerald-600 transition-colors">
                    Register Your Shop
                  </Link>
                </li>
                <li>
                  <Link href="/partner/dashboard" className="hover:text-emerald-600 transition-colors">
                    Shopkeeper Dashboard
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Account
              </h4>
              <ul className="space-y-2.5 text-sm font-medium text-slate-600">
                <li>
                  <Link href="/signin" className="hover:text-emerald-600 transition-colors">
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link href="/signup" className="hover:text-emerald-600 transition-colors">
                    Create Account
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
            <span>© 2026 NexLo Technologies. Built for local businesses.</span>
            <span>Web & Installable PWA</span>
          </div>
        </div>
      </footer>

      {/* Mobile PWA Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-slate-200 bg-white/95 backdrop-blur-xl">
        <div className="grid grid-cols-4 h-16 px-2">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors",
                  active ? "text-emerald-600" : "text-slate-500"
                )}
              >
                <div
                  className={cn(
                    "relative px-3 py-1 rounded-full transition-colors",
                    active && "bg-emerald-50"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  {href === "/saved" && savedIds.length > 0 && (
                    <span className="absolute -top-0.5 right-0.5 px-1 min-w-4 h-4 flex items-center justify-center text-[9px] rounded-full bg-orange-500 text-white font-bold">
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
