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
  LogOut,
  LayoutDashboard,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/auth-context";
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
  const { user, signOut } = useAuth();
  const { locationText, setLocationText, detecting, detectLocation } =
    useLocationContext();
  const { query, setQuery, resetFilters } = useSearchContext();
  const [locOpen, setLocOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const handleHomeReset = () => {
    resetFilters();
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const userLabel =
    (user?.user_metadata?.full_name as string | undefined) ||
    user?.email?.split("@")[0] ||
    "Account";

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
    <div className="min-h-screen flex flex-col bg-[#FAFAF7] text-[#121714] pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-black/[0.07] bg-[#FAFAF7]/92 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-14 md:h-[66px] flex items-center justify-between gap-2.5 lg:gap-5">
            {/* Brand + Neighborhood Selector */}
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <Link
                href="/"
                onClick={handleHomeReset}
                aria-label="NexLo Home"
                className="shrink-0"
              >
                <NexLoLogo size="md" />
              </Link>

              <div className="h-4 w-px bg-black/12 shrink-0" />

              <div className="relative min-w-0">
                <button
                  type="button"
                  onClick={() => setLocOpen((v) => !v)}
                  className="flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-black/[0.04] transition-colors cursor-pointer max-w-[138px] sm:max-w-[200px] text-left"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                  <div className="min-w-0 leading-tight">
                    <span className="block text-xs font-bold text-[#121714] truncate">
                      {primaryArea}
                    </span>
                    {secondaryArea && (
                      <span className="hidden xl:block text-[10px] text-[#656B67] truncate">
                        {secondaryArea}
                      </span>
                    )}
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-[#656B67] shrink-0" />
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
                        className="fixed sm:absolute inset-x-3 bottom-20 sm:inset-x-auto sm:bottom-auto sm:left-0 sm:mt-2 sm:w-72 rounded-2xl bg-white border border-black/[0.09] shadow-2xl p-2 z-50"
                      >
                        <div className="flex items-center justify-between px-2.5 py-1.5 sm:hidden">
                          <span className="text-xs font-bold text-[#121714]">
                            Choose neighborhood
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
                          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-[#15803D] bg-emerald-50/70 sm:bg-transparent hover:bg-emerald-50 transition-colors cursor-pointer"
                        >
                          <LocateFixed className="w-4 h-4 shrink-0" />
                          {detecting
                            ? "Detecting GPS..."
                            : "Use current GPS location"}
                        </button>

                        <div className="my-1.5 border-t border-black/[0.06]" />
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
                              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-[#4A504C] hover:bg-[#FAFAF7] hover:text-[#121714] transition-colors cursor-pointer text-left"
                            >
                              <span className="truncate">{area}</span>
                              {selected && (
                                <Check className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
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

            {/* Desktop Search Pill */}
            <div className="hidden md:flex flex-1 max-w-md lg:max-w-lg items-center gap-2 h-10 px-3.5 rounded-full bg-white border border-black/[0.09] shadow-[0_1px_2px_rgba(18,23,20,0.03)] hover:border-black/[0.16] focus-within:border-[#15803D] focus-within:ring-2 focus-within:ring-[#15803D]/12 transition-all">
              <Search className="w-4 h-4 text-zinc-400 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder='Search "milk", "bakery", "dawai", or stores...'
                className="w-full bg-transparent text-sm text-[#121714] placeholder:text-zinc-400 outline-none"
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

            {/* Right Navigation + Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <nav className="hidden md:flex items-center gap-1">
                <Link
                  href="/map"
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-semibold transition-colors",
                    pathname.startsWith("/map")
                      ? "bg-[#F3F2ED] text-[#121714]"
                      : "text-[#4A504C] hover:text-[#121714] hover:bg-black/[0.03]"
                  )}
                >
                  Map
                </Link>
                <Link
                  href="/saved"
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-semibold transition-colors inline-flex items-center gap-1.5",
                    pathname.startsWith("/saved")
                      ? "bg-[#F3F2ED] text-[#121714]"
                      : "text-[#4A504C] hover:text-[#121714] hover:bg-black/[0.03]"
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
                      ? "bg-emerald-50 text-[#15803D]"
                      : "text-[#4A504C] hover:text-[#15803D] hover:bg-emerald-50/60"
                  )}
                >
                  For Shops
                </Link>
              </nav>

              <Link
                href="/partner/register"
                className="hidden lg:inline-flex items-center px-3.5 h-9 rounded-full border border-black/[0.1] bg-white text-xs font-semibold text-[#121714] hover:border-[#15803D] hover:text-[#15803D] transition-colors"
              >
                List a shop
              </Link>

              {user ? (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setAccountOpen((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-3 h-8 sm:h-9 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-bold text-[#15803D] hover:bg-emerald-100/70 transition-colors cursor-pointer"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#15803D] text-white text-[10px] font-bold flex items-center justify-center uppercase">
                      {userLabel.slice(0, 1)}
                    </span>
                    <span className="hidden sm:inline max-w-[100px] truncate">
                      {userLabel}
                    </span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>

                  {accountOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => setAccountOpen(false)}
                      />
                      <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white border border-black/[0.08] shadow-xl p-2 z-50 space-y-1">
                        <div className="px-3 py-2 border-b border-black/[0.06]">
                          <p className="text-xs font-bold text-[#121714] truncate">
                            {userLabel}
                          </p>
                          <p className="text-[11px] text-[#656B67] truncate">
                            {user.email}
                          </p>
                        </div>
                        <Link
                          href="/partner/dashboard"
                          onClick={() => setAccountOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-[#121714] hover:bg-[#FAFAF7]"
                        >
                          <LayoutDashboard className="w-3.5 h-3.5 text-[#15803D]" />
                          Shop Dashboard
                        </Link>
                        <button
                          type="button"
                          onClick={async () => {
                            await signOut();
                            setAccountOpen(false);
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer text-left"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          Sign out
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <Link
                  href="/signin"
                  className="inline-flex items-center justify-center px-3.5 sm:px-4 h-8 sm:h-9 rounded-full text-xs font-semibold bg-[#121714] text-white hover:bg-zinc-800 transition-colors"
                >
                  Sign in
                </Link>
              )}
            </div>
          </div>

          {/* Mobile Search Strip on Home */}
          {pathname === "/" && (
            <div className="md:hidden pb-2.5">
              <div className="flex items-center gap-2 h-10 px-3 rounded-xl bg-white border border-black/[0.09] shadow-[0_1px_2px_rgba(18,23,20,0.03)] focus-within:border-[#15803D] transition-all">
                <Search className="w-4 h-4 text-zinc-400 shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder='Search "milk", "samosa", "charger"...'
                  className="w-full bg-transparent text-base text-[#121714] placeholder:text-zinc-400 outline-none min-w-0"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="p-1 text-zinc-400 shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={detectLocation}
                    aria-label="Detect GPS"
                    className="p-1 text-[#15803D] shrink-0"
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
      <main className="flex-1 min-w-0">{children}</main>

      {/* Footer */}
      <footer className="border-t border-black/[0.07] bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-12 gap-6 sm:gap-8">
            <div className="col-span-2 sm:col-span-4 md:col-span-5 space-y-2.5">
              <NexLoLogo size="sm" />
              <p className="text-xs sm:text-sm text-[#656B67] max-w-sm leading-relaxed">
                Shop directly from your neighborhood kiranas, bakeries,
                pharmacies, and repair stores—via WhatsApp or call, with zero
                commissions.
              </p>
            </div>

            <div className="md:col-span-2 space-y-2.5">
              <h4 className="text-xs font-bold text-[#121714]">Explore</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-[#656B67]">
                <li>
                  <Link
                    href="/"
                    onClick={handleHomeReset}
                    className="hover:text-[#121714] transition-colors"
                  >
                    Nearby Stores
                  </Link>
                </li>
                <li>
                  <Link href="/map" className="hover:text-[#121714] transition-colors">
                    Map View
                  </Link>
                </li>
                <li>
                  <Link href="/saved" className="hover:text-[#121714] transition-colors">
                    Saved Shops
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <h4 className="text-xs font-bold text-[#121714]">
                For Shopkeepers
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-[#656B67]">
                <li>
                  <Link href="/partner" className="hover:text-[#121714] transition-colors">
                    Partner Overview
                  </Link>
                </li>
                <li>
                  <Link href="/partner/register" className="hover:text-[#121714] transition-colors">
                    Register Your Store
                  </Link>
                </li>
                <li>
                  <Link href="/partner/dashboard" className="hover:text-[#121714] transition-colors">
                    Store Dashboard & QR
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1 md:col-span-2 space-y-2.5">
              <h4 className="text-xs font-bold text-[#121714]">Account</h4>
              <ul className="flex sm:block gap-5 sm:gap-0 sm:space-y-2 text-xs sm:text-sm text-[#656B67]">
                <li>
                  <Link href="/signin" className="hover:text-[#121714] transition-colors">
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link href="/signup" className="hover:text-[#121714] transition-colors">
                    Create Account
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-black/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-zinc-400">
            <span>© 2026 NexLo Technologies</span>
            <span>Direct WhatsApp Ordering · Google Maps Integrated</span>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-black/[0.08] bg-white/95 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]">
        <div className="grid grid-cols-4 h-[58px]">
          {MOBILE_NAV.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={href === "/" ? handleHomeReset : undefined}
                className={cn(
                  "relative flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-all active:scale-95",
                  active ? "text-[#15803D]" : "text-[#656B67]"
                )}
              >
                {active && (
                  <span className="absolute top-0 inset-x-7 h-0.5 rounded-b-full bg-[#15803D]" />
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
