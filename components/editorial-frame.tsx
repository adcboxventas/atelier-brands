import { cn } from "@/lib/utils";

export function EditorialFrame({
  title,
  subtitle,
  className,
  palette = {
    base: "#181411",
    accent: "#a97742",
    detail: "#f4eadb",
  },
}: {
  title: string;
  subtitle: string;
  className?: string;
  palette?: {
    base: string;
    accent: string;
    detail: string;
  };
}) {
  return (
    <div
      className={cn("relative overflow-hidden rounded-[2rem] border border-white/30 shadow-float", className)}
      style={{ background: `linear-gradient(145deg, ${palette.base}, ${palette.base} 50%, ${palette.accent})` }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_28%),linear-gradient(180deg,transparent,rgba(0,0,0,0.18))]" />
      <div className="relative flex min-h-[420px] flex-col justify-between p-8 text-white">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.32em] text-white/65">
          <span>Atelier Brands</span>
          <span>Luxury Presentation</span>
        </div>
        <div className="space-y-5">
          <div className="grid gap-2 rounded-[1.7rem] border border-white/20 bg-white/10 p-5 backdrop-blur">
            <span className="text-[0.7rem] uppercase tracking-[0.3em] text-white/65">Edición premium</span>
            <h3 className="font-display text-4xl leading-none">{title}</h3>
            <p className="max-w-sm text-sm leading-7 text-white/75">{subtitle}</p>
          </div>
          <div className="flex gap-3">
            <div className="h-28 w-20 rounded-[1.2rem] border border-white/20 bg-white/10" />
            <div className="h-36 flex-1 rounded-[1.5rem] border border-white/20 bg-white/10" />
          </div>
        </div>
      </div>
      <div
        className="absolute bottom-5 right-5 h-24 w-24 rounded-full border border-white/20"
        style={{ backgroundColor: `${palette.detail}20` }}
      />
    </div>
  );
}
