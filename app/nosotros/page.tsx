import type { Metadata } from "next";

import { AnimatedSection } from "@/components/animated-section";
import { EditorialFrame } from "@/components/editorial-frame";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conoce la filosofía de Atelier Brands: lujo sobrio, atención al detalle y desarrollo consultivo para cajas y estuches premium.",
};

const pillars = [
  {
    title: "Filosofía de marca",
    description: "Creemos que la presentación de un proyecto debe sostener su valor, no solo contenerlo.",
  },
  {
    title: "Detalle material",
    description: "Cada textura, proporción y acabado participa en la percepción final de calidad.",
  },
  {
    title: "Acompañamiento consultivo",
    description: "Trabajamos desde la lectura del proyecto para proponer soluciones que dialoguen con su contexto.",
  },
];

export default function NosotrosPage() {
  return (
    <div className="container space-y-16 py-16">
      <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
        <AnimatedSection className="space-y-6">
          <SectionHeading
            eyebrow="Nosotros"
            title="Atelier Brands une lenguaje editorial, precisión constructiva y presencia sensorial."
            description="No diseñamos cajas como un accesorio decorativo. Las concebimos como una extensión del proyecto, de la marca y de la experiencia que debe quedar en la memoria del cliente."
          />
          <p className="max-w-2xl text-base leading-8 text-concrete">
            Nuestro enfoque combina sofisticación, orden visual y sensibilidad por el tacto. Eso nos permite crear soluciones que se sienten cercanas al diseño de objeto, al portafolio arquitectónico y al lujo sobrio.
          </p>
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <EditorialFrame
            title="Luxury Design Studio"
            subtitle="Piezas concebidas con una mirada consultiva para arquitectura, ingeniería y marcas que cuidan cada impresión."
          />
        </AnimatedSection>
      </div>

      <AnimatedSection delay={0.15}>
        <div className="grid gap-5 lg:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-[1.9rem] border border-[rgba(24,20,17,0.08)] bg-white/65 p-8 shadow-soft"
            >
              <h2 className="font-display text-4xl leading-none text-ink">{pillar.title}</h2>
              <p className="mt-4 text-sm leading-7 text-concrete">{pillar.description}</p>
            </article>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
}
