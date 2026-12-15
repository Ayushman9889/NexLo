import React, { useId } from "react";
import { cn } from "@/lib/utils";

interface NexLoLogoProps {
  size?: "sm" | "md" | "lg";
  inverted?: boolean;
  className?: string;
}

export function NexLoMark({ className = "w-8 h-8" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `nexlo-mark-${uid}`;

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="0"
          y1="0"
          x2="36"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#16A34A" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
      </defs>
      <rect width="36" height="36" rx="10" fill={`url(#${gradId})`} />
      <path
        d="M10 25.5V12.5C10 11.4 10.9 10.5 12 10.5H13.4C14.1 10.5 14.75 10.85 15.1 11.45L21 21.5V10.5H26V23.5C26 24.6 25.1 25.5 24 25.5H22.6C21.9 25.5 21.25 25.15 20.9 24.55L15 14.5V25.5H10Z"
        fill="#FFFFFF"
      />
      <circle cx="23.5" cy="13" r="2.2" fill="#F97316" />
    </svg>
  );
}

export function NexLoLogo({
  size = "md",
  inverted = false,
  className,
}: NexLoLogoProps) {
  const markSize =
    size === "sm"
      ? "w-7 h-7"
      : size === "lg"
        ? "w-10 h-10"
        : "w-7 h-7 sm:w-8 sm:h-8";
  const textSize =
    size === "sm"
      ? "text-[18px]"
      : size === "lg"
        ? "text-[24px]"
        : "text-[18px] sm:text-[20px]";

  return (
    <div className={cn("inline-flex items-center gap-2 select-none", className)}>
      <NexLoMark className={markSize} />
      <span
        className={cn(
          "font-extrabold tracking-[-0.04em] leading-none",
          textSize,
          inverted ? "text-white" : "text-[#121714]"
        )}
      >
        Nex
        <span className={inverted ? "text-emerald-400" : "text-[#15803D]"}>
          Lo
        </span>
      </span>
    </div>
  );
}
