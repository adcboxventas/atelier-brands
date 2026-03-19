import { Award, Box, Layers3, Ruler, Sparkles, SwatchBook } from "lucide-react";

const items = [
  {
    icon: Ruler,
    title: "Precisión en proporción",
    description: "Estructuras pensadas para ordenar planos, memorias, muestras y piezas ejecutivas sin improvisación.",
  },
  {
    icon: SwatchBook,
    title: "Materialidad perceptible",
    description: "Papeles, recubrimientos y acabados seleccionados para comunicar valor a primera vista y al tacto.",
  },
  {
    icon: Layers3,
    title: "Presentación jerárquica",
    description: "Cada elemento encuentra su lugar para mejorar lectura, recorrido y narrativa del proyecto.",
  },
  {
    icon: Sparkles,
    title: "Acabados sobrios",
    description: "Metálicos discretos, serigrafía precisa y detalles de bajo contraste con lenguaje premium.",
  },
  {
    icon: Box,
    title: "Modelos listos para compra",
    description: "Una línea inmediata para resolver entregas de alto nivel con estructura preparada para ecommerce.",
  },
  {
    icon: Award,
    title: "Desarrollo consultivo",
    description: "Pedidos personalizados para marcas y despachos que requieren una propuesta singular y de alto valor.",
  },
];

export function BenefitGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <article
          key={item.title}
          className="rounded-[1.8rem] border border-[rgba(24,20,17,0.08)] bg-[rgba(255,255,255,0.56)] p-6 shadow-soft"
        >
          <item.icon className="mb-5 h-5 w-5 text-bronze" />
          <h3 className="font-display text-3xl leading-none text-ink">{item.title}</h3>
          <p className="mt-3 text-sm leading-7 text-concrete">{item.description}</p>
        </article>
      ))}
    </div>
  );
}
