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
    title: "Orders straight to your WhatsApp",
    desc: "Customers browse your real product photos and send a structured item list directly to your WhatsApp or call you.",
  },
  {
    icon: TrendingUp,
    title: "0% commission. Keep 100% margin.",
    desc: "No payment gateway cuts, no middleman fees, and no payout delays—customers pay you directly on delivery or pickup.",
  },
  {
    icon: MapPin,
    title: "Delivery or store pickup—your choice",
    desc: "Offer local delivery if you have staff, or mark your store as pickup-only so neighbors visit and collect.",
  },
  {
    icon: QrCode,
    title: "Free counter QR code & catalog link",
    desc: "Print your NexLo QR code for your billing counter or share your catalog link on your WhatsApp Status daily.",
  },
];

export default function PartnerPage() {
  return (
    <div className="space-y-16 pb-16">
      {/* Light Editorial Partner Hero */}
      <section className="border-b border-stone-200/80 bg-gradient-to-b from-[#F4F3EE] to-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#15803D]">
              <span className="w-2 h-2 rounded-full bg-[#15803D]" />
              For Local Shopkeepers & Neighborhood Stores
            </span>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#111817] leading-[1.08]">
              Compete with 5-minute apps—with{" "}
              <span className="font-editorial text-[#15803D] text-[1.12em]">
                zero commission.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-stone-600 max-w-xl leading-relaxed">
              Put your shop online in 2 minutes. Upload product photos, pin your
              store on Google Maps, and take orders directly on WhatsApp.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/partner/register"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#111817] text-white text-sm font-semibold hover:bg-stone-800 transition-colors"
              >
                Register your shop free
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/partner/dashboard"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-stone-200 bg-white text-[#111817] text-sm font-semibold hover:bg-stone-50 transition-colors"
              >
                <Store className="w-4 h-4 text-[#15803D]" />
                Preview store dashboard
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white border border-stone-200/90 overflow-hidden shadow-[0_18px_40px_-16px_rgba(17,24,23,0.12)]">
              <div className="h-44 overflow-hidden">
                <img
                  src="/images/shop-bakery.jpg"
                  alt="Local bakery counter"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-4">
                <h2 className="font-bold text-base text-[#111817]">
                  Go online in 3 steps
                </h2>
                <ul className="space-y-3 text-sm">
                  {[
                    "Add shop name, area & Google Maps location",
                    "Set WhatsApp order number & delivery/pickup preference",
                    "Upload items & print your counter QR code",
                  ].map((step, i) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-emerald-50 border border-emerald-200 text-[#15803D] text-xs font-bold flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <span className="text-stone-600">{step}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-stone-100 flex items-center gap-2 text-xs text-[#15803D] font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  No payment gateway or GST required to start
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {BENEFITS.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="rounded-2xl bg-white border border-stone-200/80 p-6 sm:p-7 flex items-start gap-4"
          >
            <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-100 text-[#15803D] flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-[#111817]">{title}</h3>
              <p className="text-sm text-stone-600 mt-1.5 leading-relaxed">
                {desc}
              </p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
