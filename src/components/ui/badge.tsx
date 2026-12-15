import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-zinc-100 text-zinc-700",
        emerald: "bg-emerald-50 text-[#0F6B3E] border border-emerald-200/70",
        saffron: "bg-orange-50 text-orange-800 border border-orange-200/70",
        amber: "bg-amber-50 text-amber-800 border border-amber-200/70",
        dark: "bg-zinc-900 text-white",
        danger: "bg-red-50 text-red-700 border border-red-200/70",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, className }))} {...props} />
  );
}
