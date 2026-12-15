import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-stone-100 text-stone-700",
        emerald: "bg-emerald-50 text-emerald-800 border border-emerald-200/80",
        saffron: "bg-orange-50 text-orange-800 border border-orange-200/80",
        amber: "bg-amber-50 text-amber-800 border border-amber-200/80",
        dark: "bg-[#111817] text-white",
        danger: "bg-red-50 text-red-700 border border-red-200/80",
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
