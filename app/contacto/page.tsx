import type { Metadata } from "next";
import { Mail, MessageCircle, PhoneCall } from "lucide-react";

import { AnimatedSection } from "@/components/animated-section";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta a Atelier Brands para desarrollar cajas y estuches de lujo personalizados o conocer modelos de línea premium.",
};

export default function ContactoPage() {
  return (
    <div className="container space-y-12 py-16">
      <AnimatedSection>
        <SectionHeading
          eyebrow="Contacto"
          title="Conversemos sobre la mejor forma de presentar tu proyecto."
          description="Si buscas una solución premium para compra directa o una cotización personalizada, este espacio está preparado para iniciar la conversación con claridad."
        />
      </AnimatedSection>

      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <AnimatedSection delay={0.1}>
          <ContactForm />
        </AnimatedSection>
        <AnimatedSection delay={0.15}>
          <div className="space-y-5 rounded-[2rem] border border-[rgba(24,20,17,0.08)] bg-[#181411] p-8 text-ivory shadow-float">
            <p className="text-xs uppercase tracking-[0.32em] text-bronze">Atención premium</p>
            <h2 className="text-5xl leading-none">Haz que tu proyecto se presente como lo que realmente es.</h2>
            <p className="text-sm leading-7 text-white/70">
              Resolvemos desde modelos listos para compra hasta desarrollos personalizados para proyectos de alto valor.
            </p>
            <div className="space-y-4 rounded-[1.6rem] border border-white/10 bg-white/5 p-6 text-sm">
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 text-white/75 hover:text-white">
                <Mail className="h-4 w-4 text-bronze" /> {siteConfig.email}
              </a>
              <a
                href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`}
                className="flex items-center gap-3 text-white/75 hover:text-white"
              >
                <MessageCircle className="h-4 w-4 text-bronze" /> {siteConfig.whatsapp}
              </a>
              <p className="flex items-center gap-3 text-white/75">
                <PhoneCall className="h-4 w-4 text-bronze" /> Respuesta consultiva y seguimiento personalizado
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
