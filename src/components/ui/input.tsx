import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-11 w-full rounded-xl border border-black/[0.12] bg-white px-3.5 py-2 text-base sm:text-sm text-[#121714] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#15803D]/15 focus:border-[#15803D] transition-all disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";
