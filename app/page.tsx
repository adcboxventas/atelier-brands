import Link from "next/link";
import { ArrowRight, MoveRight } from "lucide-react";

import { AnimatedSection } from "@/components/animated-section";
import { ApplicationStrip } from "@/components/application-strip";
import { BenefitGrid } from "@/components/benefit-grid";
import { EditorialFrame } from "@/components/editorial-frame";
import { MaterialsShowcase } from "@/components/materials-showcase";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { TestimonialsShell } from "@/components/testimonials-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/data/products";

export default function HomePage() {
  const featuredProducts = products.filter((product) => product.featured);

  return (
    <div className="pb-10">
      <section className="container pt-10 md:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <AnimatedSection className="space-y-8">
            <Badge>Presentación premium para proyectos extraordinarios</Badge>
            <div className="space-y-6">
              <h1 className="max-w-4xl text-balance font-display text-6xl leading-[0.9] text-ink md:text-8xl">
                Un gran proyecto no se entrega. Se presenta.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-concrete">
                Atelier Brands diseña cajas y estuches de lujo personalizados para arquitectura,
                ingeniería civil y presentaciones corporativas que necesitan comunicar valor desde la
                primera impresión.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg" variant="copper">
                <Link href="/modelos-de-linea">
                  Ver modelos de línea <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/pedidos-personalizados">Solicitar cotización</Link>
              </Button>
            </div>
            <div className="grid gap-4 text-sm text-concrete sm:grid-cols-3">
              <div>
                <p className="font-display text-3xl leading-none text-ink">01</p>
                <p className="mt-2">Línea inmediata para compra premium.</p>
              </div>
              <div>
                <p className="font-display text-3xl leading-none text-ink">02</p>
                <p className="mt-2">Pedidos personalizados de alto valor.</p>
              </div>
              <div>
                <p className="font-display text-3xl leading-none text-ink">03</p>
                <p className="mt-2">Lenguaje material sobrio y arquitectónico.</p>
              </div>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <EditorialFrame
              title="Luxury Project Box"
              subtitle="Una experiencia editorial concebida para memorias, planos, renders, muestras y piezas ejecutivas."
            />
          </AnimatedSection>
        </div>
      </section>

      <section className="container mt-20">
        <AnimatedSection>
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-[2rem] border border-[rgba(24,20,17,0.08)] bg-[#181411] p-8 text-ivory shadow-float">
              <p className="text-xs uppercase tracking-[0.32em] text-bronze">Compra directa</p>
              <h2 className="mt-4 text-5xl leading-none">Modelos de línea</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/70">
                Soluciones listas para compra inmediata con variantes de tamaño, color y técnica de logo.
              </p>
              <Button asChild variant="secondary" className="mt-8 bg-white/10 text-white hover:bg-white/15">
                <Link href="/modelos-de-linea">Explorar catálogo</Link>
              </Button>
            </div>
            <div className="rounded-[2rem] border border-[rgba(24,20,17,0.08)] bg-white/65 p-8 shadow-soft">
              <p className="text-xs uppercase tracking-[0.32em] text-bronze">Desarrollo consultivo</p>
              <h2 className="mt-4 text-5xl leading-none">Pedidos personalizados</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-concrete">
                Propuestas a medida para marcas, despachos y empresas que requieren una solución singular,
                pensada desde la materialidad hasta el modo de apertura.
              </p>
              <Button asChild variant="secondary" className="mt-8">
                <Link href="/pedidos-personalizados">Iniciar cotización</Link>
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </section>

      <section className="container mt-24 space-y-12">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Beneficios de marca"
            title="Precisión, sofisticación y presencia material para clientes que valoran la presentación."
            description="La experiencia no se siente como una tienda genérica, sino como una combinación entre estudio de diseño, portafolio arquitectónico y ecommerce premium."
          />
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <BenefitGrid />
        </AnimatedSection>
      </section>

      <section className="container mt-24">
        <AnimatedSection>
          <ApplicationStrip />
        </AnimatedSection>
      </section>

      <section className="container mt-24 space-y-12">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Materiales y acabados"
            title="Una experiencia de lujo a la vista y al tacto."
            description="Papeles texturizados, estructuras rígidas, interiores curados y aplicaciones de marca pensadas para sostener una percepción premium de principio a fin."
          />
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <MaterialsShowcase />
        </AnimatedSection>
      </section>

      <section className="container mt-24 space-y-12">
        <AnimatedSection className="flex items-end justify-between gap-6 max-lg:flex-col max-lg:items-start">
          <SectionHeading
            eyebrow="Modelos destacados"
            title="Compra inmediata sin sacrificar sofisticación."
            description="Cada pieza de línea está preparada para funcionar como base premium y para escalar más adelante hacia checkout y personalización avanzada."
          />
          <Button asChild variant="ghost">
            <Link href="/modelos-de-linea">
              Ver todo el catálogo <MoveRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <div className="grid gap-5 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </AnimatedSection>
      </section>

      <section className="container mt-24 space-y-12">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Portafolio visual"
            title="Casos concebidos para arquitectura, ingeniería y dirección corporativa."
            description="Un espacio para proyectar el tipo de trabajo que Atelier Brands puede desarrollar, incluso cuando el proyecto requiere piezas totalmente personalizadas."
          />
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <PortfolioGrid />
        </AnimatedSection>
      </section>

      <section className="container mt-24 space-y-12">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Confianza"
            title="La calidad también se percibe en la forma de presentar."
            description="Dejé un espacio listo para testimoniales y prueba social premium, sin forzar una estética comercial genérica."
          />
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <TestimonialsShell />
        </AnimatedSection>
      </section>
    </div>
  );
}
