"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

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
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="rounded-3xl bg-white border border-stone-200/90 shadow-[0_20px_50px_-20px_rgba(17,24,23,0.12)] overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-5 relative bg-[#111817] min-h-[220px] md:min-h-[520px] flex flex-col justify-between p-7 text-white">
          <img
            src="/images/shop-kirana.jpg"
            alt="Local neighborhood shop"
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111817] via-[#111817]/60 to-[#111817]/25" />

          <div className="relative z-10 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#16A34A] flex items-center justify-center">
              <MapPin className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-extrabold">NexLo</span>
          </div>

          <div className="relative z-10 space-y-2">
            <h2 className="text-2xl font-extrabold leading-snug">
              Support your neighborhood,{" "}
              <span className="font-editorial text-emerald-400">every day.</span>
            </h2>
            <p className="text-xs text-stone-300 leading-relaxed">
              Sign in to access your saved local stores or manage your
              shopkeeper catalog and QR code.
            </p>
          </div>
        </div>

        <div className="md:col-span-7 p-7 sm:p-12 flex flex-col justify-center">
          <div className="max-w-sm w-full mx-auto space-y-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111817]">
                Welcome back
              </h1>
              <p className="text-sm text-stone-500 mt-1">
                Sign in to your NexLo account
              </p>
            </div>

            {signedInEmail ? (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 text-[#15803D] mx-auto" />
                <p className="text-sm font-semibold text-emerald-900">
                  Signed in as {signedInEmail}
                </p>
                <div className="flex gap-2 justify-center">
                  <Link
                    href="/"
                    className="px-4 py-2 rounded-xl bg-[#15803D] text-white text-xs font-semibold"
                  >
                    Explore shops
                  </Link>
                  <Link
                    href="/partner/dashboard"
                    className="px-4 py-2 rounded-xl bg-white border border-stone-200 text-xs font-semibold"
                  >
                    Store dashboard
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                    Email address
                  </label>
                  <Input
                    type="email"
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
                  <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                    Password
                  </label>
                  <Input
                    type="password"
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

                <p className="text-center text-xs text-stone-500 pt-2">
                  New to NexLo?{" "}
                  <Link
                    href="/signup"
                    className="text-[#15803D] font-bold hover:underline"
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
