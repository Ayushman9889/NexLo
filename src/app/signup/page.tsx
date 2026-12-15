"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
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
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [authError, setAuthError] = useState<string | null>(null);
  const [needsConfirmation, setNeedsConfirmation] = useState<string | null>(
    null
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = async (data: SignUpValues) => {
    setAuthError(null);
    const { data: result, error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: { full_name: data.fullName },
      },
    });

    if (error) {
      setAuthError(error.message);
      return;
    }

    if (result.session) {
      router.push("/");
      router.refresh();
      return;
    }

    setNeedsConfirmation(data.email);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="rounded-3xl bg-white card-surface overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-5 relative bg-[#121714] min-h-[170px] md:min-h-[470px] flex flex-col justify-between p-6 text-white">
          <img
            src="/images/shop-produce.jpg"
            alt="Fresh neighborhood market"
            className="absolute inset-0 w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121714]/95 via-[#121714]/55 to-[#121714]/20" />

          <div className="relative z-10">
            <NexLoLogo size="sm" inverted />
          </div>

          <div className="relative z-10 space-y-1.5">
            <h2 className="text-xl font-extrabold leading-snug">
              Shop local. Connect directly.
            </h2>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Bookmark your regular kirana, bakery, and pharmacy—or register
              your own store in 2 minutes.
            </p>
          </div>
        </div>

        <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
          <div className="max-w-sm w-full mx-auto space-y-5">
            <div>
              <h1 className="text-2xl font-extrabold text-[#121714]">
                Create your account
              </h1>
              <p className="text-xs sm:text-sm text-[#656B67] mt-1">
                Join NexLo for free
              </p>
            </div>

            {needsConfirmation ? (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 text-[#15803D] mx-auto" />
                <p className="text-sm font-semibold text-emerald-950">
                  Check {needsConfirmation} to confirm your account!
                </p>
                <p className="text-xs text-emerald-800">
                  Once confirmed, sign in to manage your stores or bookmarks.
                </p>
                <Link
                  href="/signin"
                  className="inline-block px-5 py-2.5 rounded-xl bg-[#15803D] text-white text-xs font-semibold"
                >
                  Go to Sign in
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {authError && (
                  <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700">
                    {authError}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#121714] mb-1.5">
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
                  <label className="block text-xs font-semibold text-[#121714] mb-1.5">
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
                  <label className="block text-xs font-semibold text-[#121714] mb-1.5">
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

                <Button
                  type="submit"
                  size="lg"
                  variant="dark"
                  disabled={isSubmitting}
                  className="w-full"
                >
                  {isSubmitting ? "Creating account..." : "Create account"}
                </Button>

                <p className="text-center text-xs text-[#656B67] pt-1">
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
