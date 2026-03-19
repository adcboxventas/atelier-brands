import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container py-24">
      <div className="max-w-2xl space-y-6 rounded-[2rem] border border-[rgba(24,20,17,0.08)] bg-white/65 p-10 shadow-soft">
        <p className="text-xs uppercase tracking-[0.32em] text-bronze">404</p>
        <h1 className="font-display text-6xl leading-none text-ink">La pieza que buscas no está disponible.</h1>
        <p className="text-base leading-8 text-concrete">
          Puedes volver al inicio o explorar los modelos de línea para continuar recorriendo la experiencia.
        </p>
        <div className="flex gap-3">
          <Button asChild>
            <Link href="/">Ir al inicio</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/modelos-de-linea">Ver catálogo</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
