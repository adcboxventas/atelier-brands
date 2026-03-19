import type { Metadata } from "next";

import { AnimatedSection } from "@/components/animated-section";
import { EditorialFrame } from "@/components/editorial-frame";
import { QuoteRequestForm } from "@/components/quote-request-form";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Pedidos personalizados",
  description:
    "Solicita una cotización premium para cajas y estuches de lujo personalizados para arquitectura, ingeniería y presentaciones corporativas.",
};

const process = [
  {
    step: "01",
    title: "Lectura del proyecto",
    description: "Entendemos el contexto, el objetivo de la presentación y el nivel de detalle que debe comunicar.",
  },
  {
    step: "02",
    title: "Curaduría material",
    description: "Definimos formato, estructura, texturas, color, técnica de logo e interior según el perfil del proyecto.",
  },
  {
    step: "03",
    title: "Cotización consultiva",
    description: "Recibes una propuesta cuidada, clara y alineada al valor de la experiencia que deseas presentar.",
  },
];

export default function PedidosPersonalizadosPage() {
  return (
    <div className="container space-y-16 py-16">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <AnimatedSection className="space-y-6">
          <SectionHeading
            eyebrow="Desarrollo a medida"
            title="Cada pedido personalizado comienza con una lectura precisa del proyecto."
            description="Aquí no se calcula un precio automático. La experiencia está diseñada para sentirse consultiva, premium y alineada con clientes que valoran una presentación singular."
          />
          <div className="space-y-4">
            {process.map((item) => (
              <article key={item.step} className="rounded-[1.8rem] border border-[rgba(24,20,17,0.08)] bg-white/65 p-6 shadow-soft">
                <p className="text-xs uppercase tracking-[0.28em] text-bronze">{item.step}</p>
                <h3 className="mt-3 font-display text-3xl leading-none text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-concrete">{item.description}</p>
              </article>
            ))}
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <EditorialFrame
            title="Custom Luxury Case"
            subtitle="Formato, texturas, interior y narrativa visual diseñados según la naturaleza del proyecto."
          />
        </AnimatedSection>
      </div>

      <AnimatedSection>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <QuoteRequestForm />
          <div className="space-y-6 rounded-[2rem] border border-[rgba(24,20,17,0.08)] bg-[#181411] p-8 text-ivory shadow-float">
            <p className="text-xs uppercase tracking-[0.32em] text-bronze">Atención personalizada</p>
            <h2 className="text-5xl leading-none">Una propuesta hecha para ser presentada como obra de alto valor.</h2>
            <p className="text-sm leading-7 text-white/70">
              Trabajamos con sensibilidad material, criterio visual y atención al detalle para que tu proyecto se perciba con el nivel que realmente tiene.
            </p>
            <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-6 text-sm leading-7 text-white/70">
              Este formulario está preparado para integrarse después con email, WhatsApp API, HubSpot, Notion o cualquier flujo comercial que elijas.
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
