import React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  MessageCircle,
  QrCode,
  Store,
  TrendingUp,
  ArrowRight,
  MapPin,
} from "lucide-react";

const BENEFITS = [
  {
    icon: MessageCircle,
    title: "Orders Straight to Your WhatsApp",
    desc: "Customers browse your real product photos and send a neat item list directly to your WhatsApp or call you.",
  },
  {
    icon: TrendingUp,
    title: "0% Commission. Keep 100% Profit.",
    desc: "No payment gateway cuts, no middleman fees, and no payout delays—customers pay you directly on delivery or pickup.",
  },
  {
    icon: MapPin,
    title: "Delivery or Store Pickup — Your Choice",
    desc: "Offer local delivery if you have staff, or mark your shop as Store Pickup so neighbors visit and collect.",
  },
  {
    icon: QrCode,
    title: "Free Shop QR Code & Link",
    desc: "Print your NexLo QR code for your shop counter or share your catalog link on your WhatsApp Status daily.",
  },
];

export default function PartnerPage() {
  return (
    <div className="space-y-12 pb-12">
      {/* Dark Photographic Partner Hero */}
      <section className="relative bg-slate-950 overflow-hidden">
        <img
          src="/images/shop-bakery.jpg"
          alt="Local shop partner counter"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/55" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-xs font-bold">
              For Local Shopkeepers & Neighborhood Businesses
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-[1.12]">
              Beat 5-minute delivery apps—with{" "}
              <span className="text-emerald-400">zero commission.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
              Put your shop on NexLo in 2 minutes. Upload product photos, pin
              your store on Google Maps, and take orders directly on WhatsApp.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/partner/register"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 text-white text-sm font-bold hover:bg-emerald-600 transition-colors shadow-lg"
              >
                Register Your Shop Free
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/partner/dashboard"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-semibold hover:bg-white/20 transition-colors"
              >
                <Store className="w-4 h-4 text-emerald-400" />
                Preview Shop Dashboard
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white/95 backdrop-blur-xl p-6 sm:p-7 shadow-2xl space-y-5">
              <h2 className="font-extrabold text-lg text-slate-900">
                Go online in 3 simple steps
              </h2>
              <ul className="space-y-4 text-sm">
                {[
                  "Enter shop name, area & Google Maps location",
                  "Add your WhatsApp number & delivery/pickup choice",
                  "Upload product photos & share your NexLo QR code",
                ].map((step, i) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-slate-700 font-medium pt-0.5">
                      {step}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-slate-200 flex items-center gap-2 text-xs text-emerald-700 font-bold">
                <CheckCircle2 className="w-4 h-4" />
                No payment gateway or GST required to start
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {BENEFITS.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-7 flex items-start gap-4 shadow-xs hover:shadow-md transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg text-slate-900">
                {title}
              </h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                {desc}
              </p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
