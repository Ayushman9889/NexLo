import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-[#15803D] text-white hover:bg-[#14532D] shadow-xs",
        whatsapp: "bg-[#25D366] text-white hover:bg-[#1EBE5D] shadow-xs",
        saffron: "bg-orange-600 text-white hover:bg-orange-700 shadow-xs",
        dark: "bg-[#121714] text-white hover:bg-zinc-800 shadow-xs",
        outline:
          "border border-[#E6E4DD] bg-white text-[#121714] hover:bg-[#F3F2ED]",
        ghost: "text-[#121714] hover:bg-[#F3F2ED]",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-lg px-3 text-xs",
        lg: "h-12 rounded-xl px-6 text-sm",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
