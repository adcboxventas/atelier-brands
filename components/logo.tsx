import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-4" aria-label="Atelier Brands">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-[#1c1714] via-[#473326] to-bronze text-xs tracking-[0.34em] text-ivory">
        AB
      </span>
      <span className="grid">
        <span className="font-display text-[1.7rem] leading-none text-ink">Atelier Brands</span>
        <span className="text-[0.68rem] uppercase tracking-[0.28em] text-concrete">
          Luxury Presentation Studio
        </span>
      </span>
    </Link>
  );
}
