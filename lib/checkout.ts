import { CartItem } from "@/lib/types";

export type CheckoutProvider = "stripe" | "mercado-pago";

export async function createCheckoutSession(
  items: CartItem[],
  provider: CheckoutProvider,
) {
  // Punto de integración:
  // 1. Crear una route handler en /app/api/checkout/route.ts
  // 2. Conectar aquí el SDK de Stripe o Mercado Pago
  // 3. Enviar items, total y metadata del cliente
  return {
    provider,
    items,
    checkoutUrl: "/carrito?status=demo",
  };
}
