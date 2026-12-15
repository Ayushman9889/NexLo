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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9 space-y-7">
      <section className="rounded-3xl bg-gradient-to-br from-[#EEF3EC] via-white to-[#FCF3E8] border border-black/[0.06] p-5 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
        <div className="lg:col-span-7 space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-[#15803D] text-xs font-bold">
            For Local Shopkeepers
          </span>

          <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-[#121714] leading-[1.12]">
            Compete with 5-minute apps—with zero commission.
          </h1>

          <p className="text-sm sm:text-base text-[#656B67] max-w-xl leading-relaxed">
            Put your neighborhood shop online in 2 minutes. Upload product
            photos, pin your store on Google Maps, and take orders directly on
            WhatsApp.
          </p>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <Link
              href="/partner/register"
              className="inline-flex items-center justify-center gap-2 px-6 h-11 rounded-xl bg-[#15803D] text-white text-xs sm:text-sm font-semibold hover:bg-[#14532D] transition-colors"
            >
              Register your shop free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/partner/dashboard"
              className="inline-flex items-center justify-center gap-2 px-5 h-11 rounded-xl border border-[#E6E4DD] bg-white text-[#121714] text-xs sm:text-sm font-semibold hover:bg-[#F3F2ED] transition-colors"
            >
              <Store className="w-4 h-4 text-[#15803D]" />
              Preview store dashboard
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl bg-white card-surface overflow-hidden">
            <div className="h-36 sm:h-40 overflow-hidden">
              <img
                src="/images/shop-bakery.jpg"
                alt="Local bakery counter"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 space-y-3">
              <h2 className="font-bold text-sm sm:text-base text-[#121714]">
                Go online in 3 steps
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                {[
                  "Add shop name, area & Google Maps location",
                  "Set WhatsApp order number & delivery/pickup preference",
                  "Upload items & print your counter QR code",
                ].map((step, i) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-50 text-[#15803D] text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-[#656B67]">{step}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2.5 border-t border-black/[0.06] flex items-center gap-2 text-xs text-[#15803D] font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                No payment gateway or GST required to start
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {BENEFITS.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="rounded-2xl card-surface p-5 sm:p-6 flex items-start gap-3.5"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#15803D] flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-[#121714]">
                {title}
              </h3>
              <p className="text-xs sm:text-sm text-[#656B67] mt-1 leading-relaxed">
                {desc}
              </p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
