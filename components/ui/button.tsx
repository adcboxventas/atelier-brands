"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-ink text-ivory shadow-soft hover:-translate-y-0.5 hover:bg-[#241d19]",
        secondary:
          "border border-[rgba(24,20,17,0.12)] bg-[rgba(255,255,255,0.72)] text-ink hover:-translate-y-0.5 hover:bg-white",
        ghost: "text-ink hover:-translate-y-0.5 hover:bg-[rgba(24,20,17,0.05)]",
        copper: "bg-gradient-to-r from-bronze to-copper text-ivory shadow-soft hover:-translate-y-0.5",
      },
      size: {
        default: "h-12 px-6",
        lg: "h-14 px-8 text-[0.95rem]",
        sm: "h-10 px-4",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);

Button.displayName = "Button";

export { Button, buttonVariants };
