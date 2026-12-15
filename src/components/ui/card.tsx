import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-white border border-zinc-200/75 shadow-[0_1px_3px_rgba(24,24,27,0.03)]",
        className
      )}
      {...props}
    />
  );
}
