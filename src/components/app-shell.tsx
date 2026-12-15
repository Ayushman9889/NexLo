"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useSavedShops } from "@/components/saved-shops-context";
import {
  POPULAR_AREAS,
  useLocationContext,
} from "@/components/location-context";

const NAV_ITEMS = [
  { href: "/", label: "Explore", icon: Compass },
  { href: "/map", label: "Map", icon: MapPin },
  { href: "/saved", label: "Saved", icon: Heart },
  { href: "/partner", label: "For Shops", icon: Store },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { savedIds } = useSavedShops();
  const { locationText, setLocationText, detecting, detectLocation } =
    useLocationContext();
  const [locOpen, setLocOpen] = useState(false);

  const shortArea = locationText.split(",")[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#111817] pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
      {/* Sticky Minimalist Header */}
      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAFAF8]/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[68px] flex items-center justify-between gap-2.5 sm:gap-4">
          {/* Brand + Responsive Location Pill */}
          <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
            <Link href="/" className="flex items-center gap-2 shrink-0 group">
              <div className="w-8 h-8 rounded-lg bg-[#15803D] flex items-center justify-center shadow-xs group-hover:bg-[#166534] transition-colors">
                <MapPin className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg sm:text-xl font-extrabold tracking-tight text-[#111817]">
                NexLo
              </span>
            </Link>

            <div className="h-4 w-px bg-stone-200 shrink-0" />

            {/* Location Picker Trigger (Visible on ALL viewports) */}
            <div className="relative min-w-0">
              <button
                type="button"
                onClick={() => setLocOpen((v) => !v)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full sm:rounded-lg bg-white sm:bg-transparent border border-stone-200/80 sm:border-transparent hover:bg-stone-200/50 text-xs font-medium text-stone-700 transition-colors cursor-pointer max-w-[165px] sm:max-w-[230px]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                <span className="truncate sm:hidden">{shortArea}</span>
                <span className="truncate hidden sm:inline">{locationText}</span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              </button>

              {/* Desktop Popover */}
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
                      transition={{ duration: 0.16 }}
                      className="fixed sm:absolute inset-x-3 bottom-20 sm:inset-x-auto sm:bottom-auto sm:left-0 sm:mt-2 sm:w-72 rounded-2xl bg-white border border-stone-200 shadow-2xl p-2.5 z-50"
                    >
                      <div className="flex items-center justify-between px-2.5 py-1.5 sm:hidden">
                        <span className="text-xs font-bold text-[#111817]">
                          Choose neighborhood
                        </span>
                        <button
                          type="button"
                          onClick={() => setLocOpen(false)}
                          className="p-1 rounded-lg text-stone-400 hover:text-stone-700"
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
                        className="w-full flex items-center gap-2.5 px-3 py-3 sm:py-2.5 rounded-xl text-xs font-semibold text-[#15803D] bg-emerald-50/70 sm:bg-transparent hover:bg-emerald-50 transition-colors cursor-pointer"
                      >
                        <LocateFixed className="w-4 h-4 shrink-0" />
                        {detecting
                          ? "Detecting GPS..."
                          : "Use my current GPS location"}
                      </button>

                      <div className="my-1.5 border-t border-stone-100" />
                      <p className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-stone-400">
                        Neighborhoods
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
                            className="w-full flex items-center justify-between px-3 py-2.5 sm:py-2 rounded-xl text-xs font-medium text-stone-700 hover:bg-stone-50 transition-colors cursor-pointer text-left"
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

          {/* Center Minimal Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map(({ href, label }) => {
              const active =
                href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "relative py-2 text-sm font-medium transition-colors flex items-center gap-1.5",
                    active
                      ? "text-[#111817] font-semibold"
                      : "text-stone-500 hover:text-[#111817]"
                  )}
                >
                  <span>{label}</span>
                  {href === "/saved" && savedIds.length > 0 && (
                    <span className="px-1.5 py-0.5 text-[10px] leading-none rounded-full bg-orange-600 text-white font-bold tabular-nums">
                      {savedIds.length}
                    </span>
                  )}
                  {active && (
                    <motion.span
                      layoutId="activeHeaderIndicator"
                      className="absolute -bottom-[15px] inset-x-0 h-[2px] bg-[#15803D] rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/partner/register"
              className="hidden sm:inline-flex items-center text-xs font-semibold text-stone-600 hover:text-[#15803D] transition-colors px-2 py-1.5"
            >
              List a shop
            </Link>
            <Link
              href="/signin"
              className="inline-flex items-center justify-center px-3.5 sm:px-4 h-9 rounded-full text-xs font-semibold bg-[#111817] text-white hover:bg-stone-800 transition-colors"
            >
              Sign in
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Editorial Footer */}
      <footer className="border-t border-stone-200/80 bg-white mt-16 sm:mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-12 gap-8 sm:gap-10">
            <div className="col-span-2 sm:col-span-4 md:col-span-5 space-y-3.5">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#15803D] flex items-center justify-center">
                  <MapPin className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-lg font-extrabold text-[#111817]">
                  NexLo
                </span>
              </div>
              <p className="text-sm text-stone-500 max-w-sm leading-relaxed">
                Connecting neighborhoods directly with their local kiranas,
                bakeries, pharmacies, and repair shops.{" "}
                <span className="font-editorial text-base text-stone-800">
                  Zero middlemen, zero commissions.
                </span>
              </p>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                Discover
              </h4>
              <ul className="space-y-2.5 text-sm text-stone-600">
                <li>
                  <Link href="/" className="hover:text-[#111817] transition-colors">
                    Nearby Shops
                  </Link>
                </li>
                <li>
                  <Link href="/map" className="hover:text-[#111817] transition-colors">
                    Google Map
                  </Link>
                </li>
                <li>
                  <Link href="/saved" className="hover:text-[#111817] transition-colors">
                    Saved Stores
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                For Shopkeepers
              </h4>
              <ul className="space-y-2.5 text-sm text-stone-600">
                <li>
                  <Link href="/partner" className="hover:text-[#111817] transition-colors">
                    Partner Overview
                  </Link>
                </li>
                <li>
                  <Link href="/partner/register" className="hover:text-[#111817] transition-colors">
                    Register Store
                  </Link>
                </li>
                <li>
                  <Link href="/partner/dashboard" className="hover:text-[#111817] transition-colors">
                    Dashboard & QR
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1 md:col-span-2 space-y-3">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                Account
              </h4>
              <ul className="flex sm:block gap-5 sm:gap-0 sm:space-y-2.5 text-sm text-stone-600">
                <li>
                  <Link href="/signin" className="hover:text-[#111817] transition-colors">
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link href="/signup" className="hover:text-[#111817] transition-colors">
                    Create Account
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-stone-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-stone-400">
            <span>© 2026 NexLo Technologies</span>
            <span>Built for local neighborhood commerce · PWA Ready</span>
          </div>
        </div>
      </footer>

      {/* Mobile PWA Bottom Navigation with Safe Area */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-stone-200/90 bg-white/95 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]">
        <div className="grid grid-cols-4 h-16 px-1">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-all active:scale-95",
                  active ? "text-[#15803D]" : "text-stone-500"
                )}
              >
                <div
                  className={cn(
                    "relative px-3.5 py-1 rounded-full transition-colors",
                    active && "bg-emerald-50"
                  )}
                >
                  <Icon className="w-[18px] h-[18px]" />
                  {href === "/saved" && savedIds.length > 0 && (
                    <span className="absolute -top-0.5 right-0.5 px-1 min-w-4 h-4 flex items-center justify-center text-[9px] rounded-full bg-orange-600 text-white font-bold tabular-nums">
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
