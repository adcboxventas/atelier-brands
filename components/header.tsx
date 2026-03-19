"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { usePathname } from "next/navigation";

import { useCart } from "@/components/cart-provider";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Inicio" },
  { href: "/modelos-de-linea", label: "Modelos de línea" },
  { href: "/pedidos-personalizados", label: "Pedidos personalizados" },
  { href: "/portafolio", label: "Portafolio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

export function Header() {
  const pathname = usePathname();
  const { itemCount } = useCart();

  return (
    <header className="sticky top-4 z-50">
      <div className="container">
        <div className="rounded-[2rem] border border-[rgba(24,20,17,0.08)] bg-[rgba(248,244,237,0.82)] px-4 py-3 shadow-soft backdrop-blur md:px-6">
          <div className="flex items-center justify-between gap-4">
            <Logo />
            <nav className="hidden items-center gap-6 lg:flex" aria-label="Principal">
              {navItems.map((item) => {
                const active = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn("text-sm text-concrete transition-colors hover:text-ink", active && "text-ink")}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="flex items-center gap-2">
              <Button asChild variant="ghost" size="icon">
                <Link href="/carrito" aria-label={`Carrito con ${itemCount} productos`}>
                  <span className="relative inline-flex">
                    <ShoppingBag className="h-5 w-5" />
                    <span className="absolute -right-2 -top-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-bronze px-1 text-[0.65rem] text-white">
                      {itemCount}
                    </span>
                  </span>
                </Link>
              </Button>
              <Button asChild variant="secondary" className="hidden md:inline-flex">
                <Link href="/pedidos-personalizados">Solicitar cotización</Link>
              </Button>
            </div>
          </div>
          <nav
            className="mt-3 flex gap-5 overflow-x-auto pb-1 lg:hidden"
            aria-label="Principal móvil"
          >
            {navItems.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "shrink-0 text-sm text-concrete transition-colors hover:text-ink",
                    active && "text-ink",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
