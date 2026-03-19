"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { useCart } from "@/components/cart-provider";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart } = useCart();
  const [isDemoCheckout, setIsDemoCheckout] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setIsDemoCheckout(params.get("status") === "demo");
  }, []);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container space-y-10 py-16">
      <div className="space-y-4">
        <p className="text-xs uppercase tracking-[0.32em] text-bronze">Carrito</p>
        <h1 className="font-display text-6xl leading-[0.92] text-ink">Compra premium preparada para escalar.</h1>
        <p className="max-w-2xl text-base leading-8 text-concrete">
          Esta vista ya resuelve el flujo base de carrito. El siguiente paso sería conectar checkout real con
          Stripe o Mercado Pago.
        </p>
        {isDemoCheckout ? (
          <p className="rounded-2xl border border-[rgba(24,20,17,0.08)] bg-white/65 px-4 py-3 text-sm text-concrete">
            Simulación de checkout completada. Sustituye esta ruta por la URL del proveedor de pago cuando
            integres backend.
          </p>
        ) : null}
      </div>

      {items.length === 0 ? (
        <div className="rounded-[2rem] border border-[rgba(24,20,17,0.08)] bg-white/65 p-8 shadow-soft">
          <p className="text-sm leading-7 text-concrete">Aún no hay productos en el carrito.</p>
          <Button asChild className="mt-6">
            <Link href="/modelos-de-linea">Explorar modelos de línea</Link>
          </Button>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-4">
            {items.map((item) => (
              <article
                key={item.id}
                className="grid gap-4 rounded-[2rem] border border-[rgba(24,20,17,0.08)] bg-white/65 p-5 shadow-soft md:grid-cols-[140px_1fr_auto]"
              >
                <div className="relative aspect-[4/4] overflow-hidden rounded-[1.2rem] bg-[rgba(24,20,17,0.04)]">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-display text-3xl leading-none text-ink">{item.name}</h2>
                  <p className="text-sm leading-7 text-concrete">
                    {item.variant.size} · {item.variant.color} · {item.variant.logoTechnique}
                  </p>
                  <p className="text-sm text-concrete">{formatPrice(item.price)}</p>
                </div>
                <div className="flex flex-col items-start gap-3 md:items-end">
                  <label className="text-sm text-concrete">
                    Cantidad
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(event) => updateQuantity(item.id, Number(event.target.value))}
                      className="mt-2 h-11 w-24 rounded-2xl border border-[rgba(24,20,17,0.12)] bg-white/70 px-3"
                    />
                  </label>
                  <button
                    type="button"
                    className="text-sm text-concrete underline-offset-4 hover:underline"
                    onClick={() => removeItem(item.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside className="h-fit rounded-[2rem] border border-[rgba(24,20,17,0.08)] bg-[#181411] p-8 text-ivory shadow-float">
            <p className="text-xs uppercase tracking-[0.32em] text-bronze">Resumen</p>
            <div className="mt-6 flex items-center justify-between">
              <span className="text-white/70">Subtotal</span>
              <span className="font-display text-4xl leading-none">{formatPrice(total)}</span>
            </div>
            <p className="mt-4 text-sm leading-7 text-white/70">
              No incluye envío ni personalizaciones extraordinarias. La integración real de pago puede calcular
              impuestos y logística aquí.
            </p>
            <div className="mt-8 grid gap-3">
              <Button size="lg" className="bg-white text-ink hover:bg-white/90">
                Continuar a checkout
              </Button>
              <Button
                variant="secondary"
                size="lg"
                className="border-white/10 bg-white/10 text-white hover:bg-white/15"
                onClick={clearCart}
              >
                Vaciar carrito
              </Button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
