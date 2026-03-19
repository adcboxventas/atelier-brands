import type { Metadata } from "next";

import { AnimatedSection } from "@/components/animated-section";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Portafolio",
  description:
    "Explora referencias visuales de cajas y estuches premium para arquitectura, ingeniería y presentaciones corporativas.",
};

export default function PortafolioPage() {
  return (
    <div className="container space-y-12 py-16">
      <AnimatedSection>
        <SectionHeading
          eyebrow="Portafolio"
          title="Lenguaje visual para proyectos que deben sentirse memorables desde el primer contacto."
          description="Este portafolio usa composiciones editoriales y referencias de proyectos para mostrar el tipo de experiencia premium que Atelier Brands puede construir."
        />
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <PortfolioGrid />
      </AnimatedSection>
    </div>
  );
}
