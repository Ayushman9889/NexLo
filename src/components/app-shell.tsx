"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  MapPin,
  Heart,
  Store,
  ChevronDown,
  LocateFixed,
  Check,
  X,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useSavedShops } from "@/components/saved-shops-context";
import {
  POPULAR_AREAS,
  useLocationContext,
} from "@/components/location-context";
import { useSearchContext } from "@/components/search-context";
import { NexLoLogo } from "@/components/nexlo-logo";

const MOBILE_NAV = [
  { href: "/", label: "Explore", icon: Compass },
  { href: "/map", label: "Map", icon: MapPin },
  { href: "/saved", label: "Saved", icon: Heart },
  { href: "/partner", label: "For Shops", icon: Store },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { savedIds } = useSavedShops();
  const { locationText, setLocationText, detecting, detectLocation } =
    useLocationContext();
  const { query, setQuery } = useSearchContext();
  const [locOpen, setLocOpen] = useState(false);

  const areaParts = locationText.split(",");
  const primaryArea = areaParts[0]?.trim() || locationText;
  const secondaryArea = areaParts.slice(1).join(",").trim();

  const handleSearchChange = (val: string) => {
    setQuery(val);
    if (pathname !== "/" && val.trim().length > 0) {
      router.push("/");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-900 pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
      {/* Unified Marketplace Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/75 bg-white/95 backdrop-blur-xl">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Primary Row */}
          <div className="h-14 md:h-[68px] flex items-center justify-between gap-3 lg:gap-6">
            {/* Left: Logo + Location Selector */}
            <div className="flex items-center gap-3 min-w-0">
              <Link href="/" className="shrink-0">
                <NexLoLogo size="md" />
              </Link>

              <div className="h-5 w-px bg-zinc-200 shrink-0" />

              <div className="relative min-w-0">
                <button
                  type="button"
                  onClick={() => setLocOpen((v) => !v)}
                  className="flex items-center gap-1.5 px-2 py-1 rounded-lg hover:bg-zinc-100 transition-colors cursor-pointer max-w-[150px] sm:max-w-[210px] text-left"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#0F6B3E] shrink-0" />
                  <div className="min-w-0 leading-tight">
                    <span className="block text-xs font-bold text-zinc-900 truncate">
                      {primaryArea}
                    </span>
                    {secondaryArea && (
                      <span className="hidden xl:block text-[10px] text-zinc-400 truncate">
                        {secondaryArea}
                      </span>
                    )}
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                </button>

                <AnimatePresence>
                  {locOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-40 bg-black/25 sm:bg-transparent backdrop-blur-[1px] sm:backdrop-blur-none"
                        onClick={() => setLocOpen(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.14 }}
                        className="fixed sm:absolute inset-x-3 bottom-20 sm:inset-x-auto sm:bottom-auto sm:left-0 sm:mt-2 sm:w-72 rounded-2xl bg-white border border-zinc-200 shadow-2xl p-2 z-50"
                      >
                        <div className="flex items-center justify-between px-2.5 py-1.5 sm:hidden">
                          <span className="text-xs font-bold text-zinc-900">
                            Select neighborhood
                          </span>
                          <button
                            type="button"
                            onClick={() => setLocOpen(false)}
                            className="p-1 rounded-lg text-zinc-400 hover:text-zinc-700"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            detectLocation();
                            setLocOpen(false);
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-[#0F6B3E] bg-emerald-50/70 sm:bg-transparent hover:bg-emerald-50 transition-colors cursor-pointer"
                        >
                          <LocateFixed className="w-4 h-4 shrink-0" />
                          {detecting
                            ? "Detecting GPS..."
                            : "Use current GPS location"}
                        </button>

                        <div className="my-1.5 border-t border-zinc-100" />
                        <p className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                          Serviceable Areas
                        </p>

                        {POPULAR_AREAS.map((area) => {
                          const selected = locationText === area;
                          return (
                            <button
                              key={area}
                              type="button"
                              onClick={() => {
                                setLocationText(area);
                                setLocOpen(false);
                              }}
                              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition-colors cursor-pointer text-left"
                            >
                              <span className="truncate">{area}</span>
                              {selected && (
                                <Check className="w-3.5 h-3.5 text-[#0F6B3E] shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Center: Desktop Integrated Search Pill */}
            <div className="hidden md:flex flex-1 max-w-md lg:max-w-lg items-center gap-2 h-10 px-3.5 rounded-full bg-[#F5F5F3] border border-zinc-200/70 focus-within:bg-white focus-within:border-zinc-300 focus-within:shadow-sm transition-all">
              <Search className="w-4 h-4 text-zinc-400 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder='Search "milk", "bakery", "dawai", or shops...'
                className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="p-0.5 text-zinc-400 hover:text-zinc-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Right: Clean Navigation + Account */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              <nav className="hidden md:flex items-center gap-1 mr-1">
                <Link
                  href="/map"
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-semibold transition-colors",
                    pathname.startsWith("/map")
                      ? "bg-zinc-100 text-zinc-900"
                      : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50"
                  )}
                >
                  Map
                </Link>
                <Link
                  href="/saved"
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-semibold transition-colors inline-flex items-center gap-1.5",
                    pathname.startsWith("/saved")
                      ? "bg-zinc-100 text-zinc-900"
                      : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50"
                  )}
                >
                  <span>Saved</span>
                  {savedIds.length > 0 && (
                    <span className="px-1.5 py-0.5 text-[10px] leading-none rounded-full bg-orange-600 text-white font-bold tabular-nums">
                      {savedIds.length}
                    </span>
                  )}
                </Link>
                <Link
                  href="/partner"
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-semibold transition-colors",
                    pathname.startsWith("/partner")
                      ? "bg-emerald-50 text-[#0F6B3E]"
                      : "text-zinc-600 hover:text-[#0F6B3E] hover:bg-zinc-50"
                  )}
                >
                  For Shops
                </Link>
              </nav>

              <Link
                href="/partner/register"
                className="sm:hidden px-2.5 h-8 inline-flex items-center rounded-full text-[11px] font-semibold text-[#0F6B3E] bg-emerald-50"
              >
                Add Shop
              </Link>

              <Link
                href="/signin"
                className="inline-flex items-center justify-center px-3.5 h-8 sm:h-9 rounded-full text-xs font-semibold bg-zinc-900 text-white hover:bg-zinc-800 transition-colors"
              >
                Sign in
              </Link>
            </div>
          </div>

          {/* Mobile Row 2: Native-Style Search Strip */}
          {pathname === "/" && (
            <div className="md:hidden pb-3">
              <div className="flex items-center gap-2 h-10 px-3 rounded-xl bg-[#F4F4F2] border border-zinc-200/60 focus-within:bg-white focus-within:border-zinc-300 transition-all">
                <Search className="w-4 h-4 text-zinc-400 shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder='Search "milk", "samosa", "charger"...'
                  className="w-full bg-transparent text-base text-zinc-900 placeholder:text-zinc-400 outline-none"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="p-1 text-zinc-400"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={detectLocation}
                    aria-label="Detect GPS"
                    className="p-1 text-[#0F6B3E]"
                  >
                    <LocateFixed className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-zinc-200/80 bg-[#F7F7F5] mt-12">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-12 gap-6 sm:gap-8">
            <div className="col-span-2 sm:col-span-4 md:col-span-5 space-y-2.5">
              <NexLoLogo size="sm" />
              <p className="text-xs sm:text-sm text-zinc-500 max-w-sm leading-relaxed">
                Shop directly from your neighborhood kiranas, bakeries,
                pharmacies, and repair stores—via WhatsApp or call, with zero
                commissions.
              </p>
            </div>

            <div className="md:col-span-2 space-y-2">
              <h4 className="text-xs font-bold text-zinc-900">Explore</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-zinc-500">
                <li>
                  <Link href="/" className="hover:text-zinc-900 transition-colors">
                    Nearby Stores
                  </Link>
                </li>
                <li>
                  <Link href="/map" className="hover:text-zinc-900 transition-colors">
                    Map View
                  </Link>
                </li>
                <li>
                  <Link href="/saved" className="hover:text-zinc-900 transition-colors">
                    Saved Shops
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-2">
              <h4 className="text-xs font-bold text-zinc-900">For Shopkeepers</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-zinc-500">
                <li>
                  <Link href="/partner" className="hover:text-zinc-900 transition-colors">
                    Partner Overview
                  </Link>
                </li>
                <li>
                  <Link href="/partner/register" className="hover:text-zinc-900 transition-colors">
                    Register Your Store
                  </Link>
                </li>
                <li>
                  <Link href="/partner/dashboard" className="hover:text-zinc-900 transition-colors">
                    Store Dashboard & QR
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1 md:col-span-2 space-y-2">
              <h4 className="text-xs font-bold text-zinc-900">Account</h4>
              <ul className="flex sm:block gap-5 sm:gap-0 sm:space-y-2 text-xs sm:text-sm text-zinc-500">
                <li>
                  <Link href="/signin" className="hover:text-zinc-900 transition-colors">
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link href="/signup" className="hover:text-zinc-900 transition-colors">
                    Create Account
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-zinc-200/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-zinc-400">
            <span>© 2026 NexLo Technologies</span>
            <span>Direct WhatsApp Ordering · Google Maps Integrated</span>
          </div>
        </div>
      </footer>

      {/* Mobile PWA Bottom Bar */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-zinc-200 bg-white/95 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]">
        <div className="grid grid-cols-4 h-[58px]">
          {MOBILE_NAV.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "relative flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-all active:scale-95",
                  active ? "text-[#0F6B3E]" : "text-zinc-500"
                )}
              >
                {active && (
                  <span className="absolute top-0 inset-x-7 h-0.5 rounded-b-full bg-[#0F6B3E]" />
                )}
                <div className="relative">
                  <Icon
                    className="w-[19px] h-[19px]"
                    strokeWidth={active ? 2.25 : 1.75}
                  />
                  {href === "/saved" && savedIds.length > 0 && (
                    <span className="absolute -top-1 -right-2 px-1 min-w-3.5 h-3.5 flex items-center justify-center text-[9px] rounded-full bg-orange-600 text-white font-bold tabular-nums">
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
