import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, MoveRight } from "lucide-react";

import { AddToCartPanel } from "@/components/add-to-cart-panel";
import { AnimatedSection } from "@/components/animated-section";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProductBySlug, products } from "@/lib/data/products";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Producto no encontrado" };
  }

  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products.filter((entry) => entry.slug !== product.slug).slice(0, 2);

  return (
    <div className="container space-y-16 py-16">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <AnimatedSection className="space-y-4">
          <div className="grid gap-4">
            <div className="relative aspect-[4/4.6] overflow-hidden rounded-[2rem] border border-[rgba(24,20,17,0.08)] bg-white/60 shadow-soft">
              <Image src={product.images[0]} alt={product.name} fill className="object-cover" priority />
            </div>
            <div className="grid grid-cols-2 gap-4">
              {product.images.slice(1).map((image, index) => (
                <div
                  key={image}
                  className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-[rgba(24,20,17,0.08)] bg-white/60 shadow-soft"
                >
                  <Image src={image} alt={`${product.name} vista ${index + 2}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.1} className="space-y-8">
          <div className="space-y-5">
            <Badge>{product.category}</Badge>
            <div className="space-y-4">
              <h1 className="font-display text-6xl leading-[0.92] text-ink">{product.name}</h1>
              <p className="max-w-xl text-base leading-8 text-concrete">{product.description}</p>
            </div>
            <p className="text-sm uppercase tracking-[0.22em] text-concrete">{product.dimensions}</p>
          </div>
          <AddToCartPanel product={product} />
        </AnimatedSection>
      </div>

      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Beneficios"
            title="Diseñado para sostener una percepción impecable del proyecto."
            description="Cada modelo de línea funciona como una base premium y mantiene una lógica visual adecuada para presentaciones de alto valor."
          />
          <div className="mt-8 space-y-4 rounded-[2rem] border border-[rgba(24,20,17,0.08)] bg-white/60 p-8 shadow-soft">
            {product.benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 text-bronze" />
                <p className="text-sm leading-7 text-concrete">{benefit}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <div className="rounded-[2rem] border border-[rgba(24,20,17,0.08)] bg-white/60 p-8 shadow-soft">
            <Accordion type="single" collapsible defaultValue="materials">
              <AccordionItem value="materials">
                <AccordionTrigger>Materiales</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-2">
                    {product.materials.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="finishes">
                <AccordionTrigger>Acabados</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-2">
                    {product.finishes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="applications">
                <AccordionTrigger>Aplicaciones recomendadas</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-2">
                    {product.applications.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </AnimatedSection>
      </div>

      <section className="space-y-8">
        <div className="flex items-end justify-between gap-4 max-md:flex-col max-md:items-start">
          <SectionHeading eyebrow="Relacionados" title="Más piezas de línea con lenguaje premium." />
          <Button asChild variant="ghost">
            <Link href="/modelos-de-linea">
              Volver al catálogo <MoveRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          {relatedProducts.map((relatedProduct) => (
            <ProductCard key={relatedProduct.slug} product={relatedProduct} />
          ))}
        </div>
      </section>
    </div>
  );
}
