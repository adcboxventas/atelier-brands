import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl space-y-4", className)}>
      <p className="text-xs font-semibold uppercase tracking-[0.32em] text-bronze">{eyebrow}</p>
      <h2 className="font-display text-4xl leading-[0.95] text-ink md:text-5xl">{title}</h2>
      {description ? <p className="max-w-2xl text-base leading-7 text-concrete">{description}</p> : null}
    </div>
  );
}
