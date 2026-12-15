import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-white border border-black/[0.06] shadow-[0_1px_3px_rgba(18,23,20,0.04),0_6px_20px_-6px_rgba(18,23,20,0.05)]",
        className
      )}
      {...props}
    />
  );
}
