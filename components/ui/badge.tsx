import { cn } from "@/lib/utils";

export function Badge({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-[rgba(24,20,17,0.1)] bg-white/65 px-3 py-1 text-[0.72rem] uppercase tracking-[0.24em] text-concrete",
        className,
      )}
    >
      {children}
    </span>
  );
}
