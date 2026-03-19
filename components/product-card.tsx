"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { useCart } from "@/components/cart-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-[rgba(24,20,17,0.08)] bg-[rgba(255,255,255,0.54)] shadow-soft">
      <Link href={`/modelos-de-linea/${product.slug}`} className="block">
        <div className="relative aspect-[4/4.4] overflow-hidden bg-[rgba(24,20,17,0.04)]">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      </Link>
      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between gap-3">
          <Badge>{product.category}</Badge>
          <span className="text-sm text-concrete">{formatPrice(product.price)}</span>
        </div>
        <div className="space-y-2">
          <h3 className="font-display text-3xl leading-none text-ink">{product.name}</h3>
          <p className="text-sm leading-7 text-concrete">{product.shortDescription}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            className="flex-1"
            onClick={() =>
              addItem(
                {
                  slug: product.slug,
                  name: product.name,
                  image: product.images[0],
                  price: product.price,
                },
                {
                  size: "Carta",
                  color: "Negro",
                  logoTechnique: "Serigrafía",
                },
              )
            }
          >
            Agregar al carrito
          </Button>
          <Button asChild variant="secondary" className="flex-1">
            <Link href={`/modelos-de-linea/${product.slug}`}>
              Ver detalle <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
