"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { NexLoLogo } from "@/components/nexlo-logo";

const signInSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type SignInValues = z.infer<typeof signInSchema>;

export default function SignInPage() {
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
  });

  const onSubmit = (data: SignInValues) => {
    setSignedInEmail(data.email);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="rounded-3xl bg-white card-elevated border border-zinc-200/80 overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-5 relative bg-zinc-900 min-h-[170px] md:min-h-[450px] flex flex-col justify-between p-6 text-white">
          <img
            src="/images/shop-kirana.jpg"
            alt="Local neighborhood shop"
            className="absolute inset-0 w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/50 to-zinc-950/20" />

          <div className="relative z-10">
            <NexLoLogo size="sm" inverted />
          </div>

          <div className="relative z-10 space-y-1.5">
            <h2 className="text-xl font-extrabold leading-snug">
              Your neighborhood stores, all in one place.
            </h2>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Access saved local shops or manage your store catalog and counter
              QR code.
            </p>
          </div>
        </div>

        <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
          <div className="max-w-sm w-full mx-auto space-y-5">
            <div>
              <h1 className="text-2xl font-extrabold text-zinc-900">
                Welcome back
              </h1>
              <p className="text-xs sm:text-sm text-zinc-500 mt-1">
                Sign in to your NexLo account
              </p>
            </div>

            {signedInEmail ? (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 text-[#0F6B3E] mx-auto" />
                <p className="text-sm font-semibold text-emerald-950">
                  Signed in as {signedInEmail}
                </p>
                <div className="flex gap-2 justify-center">
                  <Link
                    href="/"
                    className="px-4 py-2 rounded-xl bg-[#0F6B3E] text-white text-xs font-semibold"
                  >
                    Explore shops
                  </Link>
                  <Link
                    href="/partner/dashboard"
                    className="px-4 py-2 rounded-xl bg-white border border-zinc-200 text-xs font-semibold"
                  >
                    Store dashboard
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                    Email address
                  </label>
                  <Input
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-600 mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                    Password
                  </label>
                  <Input
                    type="password"
                    autoComplete="current-password"
                    placeholder="••••••••"
                    {...register("password")}
                  />
                  {errors.password && (
                    <p className="text-xs text-red-600 mt-1">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                <Button type="submit" size="lg" variant="dark" className="w-full">
                  Sign in
                </Button>

                <p className="text-center text-xs text-zinc-500 pt-1">
                  New to NexLo?{" "}
                  <Link
                    href="/signup"
                    className="text-[#0F6B3E] font-bold hover:underline"
                  >
                    Create an account
                  </Link>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
