import * as React from "react";

import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={cn(
        "flex h-12 w-full rounded-2xl border border-[rgba(24,20,17,0.12)] bg-white/70 px-4 py-3 text-sm text-ink placeholder:text-concrete shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze",
        className,
      )}
      {...props}
    />
  );
});

Input.displayName = "Input";

export { Input };
