import Link from "next/link";
import { ArrowUpRight, Instagram, Mail, Phone } from "lucide-react";

import { Logo } from "@/components/logo";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[rgba(24,20,17,0.08)] py-10">
      <div className="container grid gap-10 md:grid-cols-[1.4fr_0.8fr_0.8fr]">
        <div className="space-y-5">
          <Logo />
          <p className="max-w-lg text-sm leading-7 text-concrete">
            Diseñamos cajas y estuches de lujo para que la presentación de un proyecto transmita orden,
            sensibilidad material y una percepción inmediata de alto valor.
          </p>
        </div>
        <div className="space-y-4">
          <p className="text-sm font-medium text-ink">Navegación</p>
          <div className="grid gap-3 text-sm text-concrete">
            <Link href="/">Inicio</Link>
            <Link href="/modelos-de-linea">Modelos de línea</Link>
            <Link href="/pedidos-personalizados">Pedidos personalizados</Link>
            <Link href="/portafolio">Portafolio</Link>
          </div>
        </div>
        <div className="space-y-4">
          <p className="text-sm font-medium text-ink">Contacto</p>
          <div className="grid gap-3 text-sm text-concrete">
            <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-2 hover:text-ink">
              <Mail className="h-4 w-4" /> {siteConfig.email}
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`}
              className="inline-flex items-center gap-2 hover:text-ink"
            >
              <Phone className="h-4 w-4" /> {siteConfig.whatsapp}
            </a>
            <a href="https://instagram.com" className="inline-flex items-center gap-2 hover:text-ink">
              <Instagram className="h-4 w-4" /> {siteConfig.instagram}
            </a>
            <Link href="/contacto" className="inline-flex items-center gap-2 text-ink">
              Agenda una conversación <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
