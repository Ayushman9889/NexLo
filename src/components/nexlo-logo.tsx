import React from "react";
import { cn } from "@/lib/utils";

interface NexLoLogoProps {
  size?: "sm" | "md" | "lg";
  inverted?: boolean;
  showTagline?: boolean;
  className?: string;
}

export function NexLoMark({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Precision geometric rounded-pin base */}
      <path
        d="M20 3C11.163 3 4 10.163 4 19C4 26.8 11.4 33.9 18.25 37.3C19.35 37.85 20.65 37.85 21.75 37.3C28.6 33.9 36 26.8 36 19C36 10.163 28.837 3 20 3Z"
        fill="#15803D"
      />
      {/* Stylized 'N' / neighborhood street path */}
      <path
        d="M13.5 25.5V14.5C13.5 13.67 14.52 13.28 15.08 13.89L24.92 24.61C25.48 25.22 26.5 24.83 26.5 24V13.5"
        stroke="#FFFFFF"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Warm local storefront beacon */}
      <circle cx="30.5" cy="9.5" r="4.5" fill="#EA580C" stroke="#FAFAF8" strokeWidth="2" />
    </svg>
  );
}

export function NexLoLogo({
  size = "md",
  inverted = false,
  showTagline = false,
  className,
}: NexLoLogoProps) {
  const markSize =
    size === "sm" ? "w-7 h-7" : size === "lg" ? "w-10 h-10" : "w-8 h-8";
  const textSize =
    size === "sm"
      ? "text-lg"
      : size === "lg"
        ? "text-2xl"
        : "text-[21px]";

  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <NexLoMark className={markSize} />
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-extrabold tracking-[-0.04em]",
            textSize,
            inverted ? "text-white" : "text-[#111817]"
          )}
        >
          Nex<span className={inverted ? "text-emerald-400" : "text-[#15803D]"}>Lo</span>
        </span>
        {showTagline && (
          <span
            className={cn(
              "text-[9px] font-semibold uppercase tracking-[0.14em] mt-0.5",
              inverted ? "text-stone-400" : "text-stone-400"
            )}
          >
            Local Market
          </span>
        )}
      </div>
    </div>
  );
}
