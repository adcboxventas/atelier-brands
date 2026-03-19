"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export function QuoteRequestForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className="space-y-6 rounded-[2rem] border border-[rgba(24,20,17,0.08)] bg-white/65 p-8 shadow-soft"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Nombre">
          <Input name="name" required placeholder="Tu nombre completo" />
        </Field>
        <Field label="Empresa">
          <Input name="company" placeholder="Despacho, constructora o empresa" />
        </Field>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Correo">
          <Input type="email" name="email" required placeholder="correo@empresa.com" />
        </Field>
        <Field label="Teléfono">
          <Input name="phone" placeholder="+52 55 0000 0000" />
        </Field>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Tipo de proyecto">
          <Select name="projectType" defaultValue="">
            <option value="" disabled>
              Selecciona una opción
            </option>
            <option>Arquitectura</option>
            <option>Ingeniería civil</option>
            <option>Corporativo</option>
            <option>Inmobiliario</option>
          </Select>
        </Field>
        <Field label="Tamaño requerido">
          <Select name="size" defaultValue="">
            <option value="" disabled>
              Selecciona un tamaño
            </option>
            <option>Carta</option>
            <option>Doble carta</option>
            <option>Formato especial</option>
          </Select>
        </Field>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Texturas de papel">
          <Input name="paperTextures" placeholder="Ej. lino, soft-touch, algodón" />
        </Field>
        <Field label="Colores">
          <Input name="colors" placeholder="Negro, marfil, gris concreto..." />
        </Field>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Técnicas de logo">
          <Input name="logo" placeholder="Serigrafía, DTF, sin logo..." />
        </Field>
        <Field label="Acabados especiales">
          <Input name="specialFinishes" placeholder="Imán, EVA, foil, barniz..." />
        </Field>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        <Field label="Cantidad">
          <Input name="quantity" type="number" min="1" placeholder="100" />
        </Field>
        <Field label="Fecha estimada">
          <Input name="estimatedDate" type="date" />
        </Field>
        <Field label="Referencia">
          <Input name="reference" placeholder="Nombre interno del proyecto" />
        </Field>
      </div>
      <Field label="Mensaje adicional">
        <Textarea
          name="message"
          placeholder="Comparte el contexto del proyecto, piezas a incluir, referencias visuales y cualquier requisito especial."
        />
      </Field>
      <Button type="submit" size="lg" className="w-full">
        Solicitar cotización
      </Button>
      {submitted ? (
        <p className="text-sm leading-7 text-concrete">
          Solicitud recibida. El formulario ya funciona del lado cliente; puedes conectarlo después a un CRM,
          webhook o servicio de email sin cambiar la experiencia visual.
        </p>
      ) : null}
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-2 text-sm text-ink">
      <span>{label}</span>
      {children}
    </label>
  );
}
