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

const signUpSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type SignUpValues = z.infer<typeof signUpSchema>;

export default function SignUpPage() {
  const [createdName, setCreatedName] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = (data: SignUpValues) => {
    setCreatedName(data.fullName);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <div className="rounded-3xl bg-white border border-stone-200/90 shadow-[0_18px_44px_-18px_rgba(17,24,23,0.12)] overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-5 relative bg-[#111817] min-h-[180px] md:min-h-[480px] flex flex-col justify-between p-6 text-white">
          <img
            src="/images/shop-produce.jpg"
            alt="Fresh neighborhood market"
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111817] via-[#111817]/60 to-[#111817]/25" />

          <div className="relative z-10">
            <NexLoLogo size="sm" inverted />
          </div>

          <div className="relative z-10 space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-extrabold leading-snug">
              Shop local.{" "}
              <span className="font-editorial text-emerald-400">
                Connect directly.
              </span>
            </h2>
            <p className="text-xs text-stone-300 leading-relaxed">
              Bookmark your regular kirana, bakery, and pharmacy—or register
              your own store in 2 minutes.
            </p>
          </div>
        </div>

        <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
          <div className="max-w-sm w-full mx-auto space-y-5">
            <div>
              <h1 className="text-2xl font-extrabold text-[#111817]">
                Create your account
              </h1>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                Join NexLo for free
              </p>
            </div>

            {createdName ? (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 text-[#15803D] mx-auto" />
                <p className="text-sm font-semibold text-emerald-900">
                  Welcome, {createdName}! Your NexLo account is ready.
                </p>
                <Link
                  href="/"
                  className="inline-block px-5 py-2.5 rounded-xl bg-[#15803D] text-white text-xs font-semibold"
                >
                  Start exploring
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                    Full name
                  </label>
                  <Input
                    autoComplete="name"
                    placeholder="Ayushman"
                    {...register("fullName")}
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-600 mt-1">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1.5">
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
                  <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                    Password
                  </label>
                  <Input
                    type="password"
                    autoComplete="new-password"
                    placeholder="At least 6 characters"
                    {...register("password")}
                  />
                  {errors.password && (
                    <p className="text-xs text-red-600 mt-1">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                <Button type="submit" size="lg" variant="dark" className="w-full">
                  Create account
                </Button>

                <p className="text-center text-xs text-stone-500 pt-1">
                  Already have an account?{" "}
                  <Link
                    href="/signin"
                    className="text-[#15803D] font-bold hover:underline"
                  >
                    Sign in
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
