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
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const BENEFITS = [
  {
    icon: MessageCircle,
    title: "Orders Straight to Your WhatsApp",
    desc: "Customers browse your products and send a neat item list directly to your WhatsApp or call you.",
  },
  {
    icon: TrendingUp,
    title: "0% Commission. Keep 100% Profit.",
    desc: "No payment gateway cuts, no middleman fees, and no payout delays—customers pay you directly.",
  },
  {
    icon: MapPin,
    title: "Delivery or Store Pickup — Your Choice",
    desc: "Offer local delivery if you have staff, or mark your shop as Store Pickup so neighbors visit and collect.",
  },
  {
    icon: QrCode,
    title: "Free Shop QR Code & Link",
    desc: "Print your NexLo QR code for your counter or share your catalog link on your WhatsApp Status daily.",
  },
];

export default function PartnerPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Hero */}
      <section className="rounded-3xl bg-surface border border-border p-6 sm:p-10 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <Badge variant="saffron">For Local Shopkeepers</Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground leading-tight">
            Compete with 5-minute delivery apps—on{" "}
            <span className="text-emerald">your own terms</span>.
          </h1>
          <p className="text-base text-muted leading-relaxed">
            Bring your neighborhood shop online in 2 minutes. Upload product
            photos, show your timings and Google Maps location, and receive
            direct WhatsApp orders with zero commissions.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/partner/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald text-white font-semibold hover:bg-emerald-dark transition-colors"
            >
              Register Your Shop Free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/partner/dashboard"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-border bg-surface text-foreground font-semibold hover:bg-slate-50 transition-colors"
            >
              <Store className="w-4 h-4 text-emerald" />
              Open Shop Dashboard
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <Card className="p-6 bg-gradient-to-br from-emerald-50 to-white border-emerald-200 space-y-4">
            <h2 className="font-bold text-lg text-foreground">
              Get ready in 3 simple steps
            </h2>
            <ul className="space-y-3 text-sm">
              {[
                "Enter shop name, area & Google Maps location",
                "Add your WhatsApp number & delivery/pickup choice",
                "Upload product photos & share your NexLo QR code",
              ].map((step, i) => (
                <li key={step} className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-emerald text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="text-slate-700 font-medium">{step}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 border-t border-emerald-200/70 flex items-center gap-2 text-xs text-emerald-800 font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              No GST or payment gateway required to start
            </div>
          </Card>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {BENEFITS.map(({ icon: Icon, title, desc }) => (
          <Card key={title} className="p-6 flex items-start gap-4">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-foreground">{title}</h3>
              <p className="text-sm text-muted mt-1 leading-relaxed">{desc}</p>
            </div>
          </Card>
        ))}
      </section>
    </div>
  );
}
