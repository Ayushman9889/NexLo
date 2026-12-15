import React from "react";
import { cn } from "@/lib/utils";

interface NexLoLogoProps {
  size?: "sm" | "md" | "lg";
  inverted?: boolean;
  className?: string;
}

export function NexLoMark({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill="#0F6B3E" />
      {/* Precision ribbon monogram forming geometric 'N' + roof/location vertex */}
      <path
        d="M10.5 25V12.2C10.5 11.22 11.72 10.76 12.37 11.5L23.63 24.5C24.28 25.24 25.5 24.78 25.5 23.8V11"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="25.5" cy="11" r="2.6" fill="#4ADE80" />
    </svg>
  );
}

export function NexLoLogo({
  size = "md",
  inverted = false,
  className,
}: NexLoLogoProps) {
  const markSize =
    size === "sm" ? "w-7 h-7" : size === "lg" ? "w-10 h-10" : "w-8 h-8";
  const textSize =
    size === "sm"
      ? "text-[18px]"
      : size === "lg"
        ? "text-[24px]"
        : "text-[20px]";

  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <NexLoMark className={markSize} />
      <span
        className={cn(
          "font-extrabold tracking-[-0.045em] leading-none",
          textSize,
          inverted ? "text-white" : "text-zinc-900"
        )}
      >
        nex<span className={inverted ? "text-emerald-400" : "text-[#0F6B3E]"}>lo</span>
      </span>
    </div>
  );
}
