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
    <div className="space-y-8 sm:space-y-10 pb-8">
      <section className="border-b border-stone-200/80 bg-gradient-to-b from-[#F4F3EE] to-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <span className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-[#15803D]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" />
              For Local Shopkeepers & Neighborhood Stores
            </span>

            <h1 className="text-[28px] sm:text-4xl lg:text-[46px] font-extrabold text-[#111817] leading-[1.09]">
              Compete with 5-minute apps—with{" "}
              <span className="font-editorial text-[#15803D] text-[1.12em]">
                zero commission.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-stone-600 max-w-xl leading-relaxed">
              Put your shop online in 2 minutes. Upload product photos, pin your
              store on Google Maps, and take orders directly on WhatsApp.
            </p>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <Link
                href="/partner/register"
                className="inline-flex items-center justify-center gap-2 px-6 h-11 rounded-xl bg-[#111817] text-white text-xs sm:text-sm font-semibold hover:bg-stone-800 transition-colors"
              >
                Register your shop free
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/partner/dashboard"
                className="inline-flex items-center justify-center gap-2 px-5 h-11 rounded-xl border border-stone-200 bg-white text-[#111817] text-xs sm:text-sm font-semibold hover:bg-stone-50 transition-colors"
              >
                <Store className="w-4 h-4 text-[#15803D]" />
                Preview store dashboard
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white border border-stone-200/90 overflow-hidden shadow-[0_14px_34px_-16px_rgba(17,24,23,0.12)]">
              <div className="h-36 sm:h-40 overflow-hidden">
                <img
                  src="/images/shop-bakery.jpg"
                  alt="Local bakery counter"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 space-y-3.5">
                <h2 className="font-bold text-sm sm:text-base text-[#111817]">
                  Go online in 3 steps
                </h2>
                <ul className="space-y-2.5 text-xs sm:text-sm">
                  {[
                    "Add shop name, area & Google Maps location",
                    "Set WhatsApp order number & delivery/pickup preference",
                    "Upload items & print your counter QR code",
                  ].map((step, i) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 text-[#15803D] text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span className="text-stone-600">{step}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2.5 border-t border-stone-100 flex items-center gap-2 text-xs text-[#15803D] font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  No payment gateway or GST required to start
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {BENEFITS.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="rounded-2xl bg-white border border-stone-200/85 p-5 sm:p-6 flex items-start gap-3.5"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 text-[#15803D] flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-[#111817]">
                {title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                {desc}
              </p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
