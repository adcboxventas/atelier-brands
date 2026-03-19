"use client";

import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";

import { useCart } from "@/components/cart-provider";
import { ProductVariantSelector } from "@/components/product-variant-selector";
import { Button } from "@/components/ui/button";
import { Product, ProductVariantOption } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

export function AddToCartPanel({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const [variant, setVariant] = useState<ProductVariantOption>({
    size: "Carta",
    color: "Negro",
    logoTechnique: "Serigrafía",
  });

  return (
    <div className="space-y-8 rounded-[2rem] border border-[rgba(24,20,17,0.08)] bg-white/70 p-8 shadow-soft">
      <div className="space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <span className="font-display text-4xl leading-none text-ink">{formatPrice(product.price)}</span>
          <span className="text-sm text-concrete">Disponible bajo producción controlada</span>
        </div>
        <p className="text-sm leading-7 text-concrete">{product.leadTime}</p>
      </div>

      <ProductVariantSelector value={variant} onChange={setVariant} />

      <div className="grid gap-3">
        <Button
          size="lg"
          onClick={() => {
            addItem(
              {
                slug: product.slug,
                name: product.name,
                image: product.images[0],
                price: product.price,
              },
              variant,
            );
            setAdded(true);
            window.setTimeout(() => setAdded(false), 2000);
          }}
        >
          {added ? <Check className="mr-2 h-4 w-4" /> : <ShoppingBag className="mr-2 h-4 w-4" />}
          {added ? "Agregado al carrito" : "Agregar al carrito"}
        </Button>
        <Button variant="secondary" size="lg">
          Comprar ahora
        </Button>
      </div>

      <div className="rounded-[1.5rem] border border-[rgba(24,20,17,0.08)] bg-[rgba(24,20,17,0.03)] p-5 text-sm leading-7 text-concrete">
        Arquitectura preparada para checkout: aquí puedes conectar Stripe o Mercado Pago usando una
        `route handler` y redirigir al usuario sin rehacer el catálogo.
      </div>
    </div>
  );
}
