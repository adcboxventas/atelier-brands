import { Metadata } from "next";

import { AnimatedSection } from "@/components/animated-section";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { products } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Modelos de línea",
  description:
    "Catálogo premium de cajas y estuches de lujo con variantes de tamaño, color y técnica de logo para compra directa.",
};

export default function ModelosPage() {
  return (
    <div className="container space-y-12 py-16">
      <AnimatedSection>
        <SectionHeading
          eyebrow="Catálogo ecommerce"
          title="Modelos de línea listos para compra directa."
          description="Una selección pensada para resolver presentaciones premium con rapidez, manteniendo una lectura sobria, material y corporativa."
        />
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <div className="grid gap-5 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
}
