"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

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
    <div className="max-w-md mx-auto px-4 py-12">
      <Card className="p-7 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-11 h-11 rounded-2xl bg-emerald text-white flex items-center justify-center mx-auto">
            <MapPin className="w-5 h-5" />
          </div>
          <h1 className="text-2xl font-extrabold text-foreground">
            Join Nex<span className="text-emerald">Lo</span>
          </h1>
          <p className="text-sm text-muted">
            Save favorite local shops or list your neighborhood business.
          </p>
        </div>

        {createdName ? (
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-center space-y-3">
            <CheckCircle2 className="w-7 h-7 text-emerald mx-auto" />
            <p className="text-sm font-semibold text-emerald-900">
              Welcome, {createdName}! Your NexLo account is ready.
            </p>
            <Link
              href="/"
              className="inline-block px-4 py-2 rounded-xl bg-emerald text-white text-xs font-semibold"
            >
              Start Exploring
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Full Name
              </label>
              <Input placeholder="Ayushman" {...register("fullName")} />
              {errors.fullName && (
                <p className="text-xs text-red-600 mt-1">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Email Address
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
              <label className="block text-xs font-semibold text-foreground mb-1">
                Password
              </label>
              <Input
                type="password"
                placeholder="At least 6 characters"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-xs text-red-600 mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            <Button type="submit" size="lg" className="w-full">
              Create Account
            </Button>

            <p className="text-center text-xs text-muted">
              Already have an account?{" "}
              <Link
                href="/signin"
                className="text-emerald font-semibold hover:underline"
              >
                Sign In
              </Link>
            </p>
          </form>
        )}
      </Card>
    </div>
  );
}
