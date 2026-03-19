"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className="space-y-5 rounded-[2rem] border border-[rgba(24,20,17,0.08)] bg-white/65 p-8 shadow-soft"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Nombre">
          <Input name="name" placeholder="Tu nombre" required />
        </Field>
        <Field label="Empresa">
          <Input name="company" placeholder="Nombre de tu empresa" />
        </Field>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Correo">
          <Input type="email" name="email" placeholder="correo@empresa.com" required />
        </Field>
        <Field label="Teléfono">
          <Input name="phone" placeholder="+52 55 0000 0000" />
        </Field>
      </div>
      <Field label="Mensaje">
        <Textarea
          name="message"
          placeholder="Cuéntanos qué tipo de presentación o estuche necesitas y el contexto de tu proyecto."
          required
        />
      </Field>
      <Button type="submit" size="lg" className="w-full">
        Enviar mensaje
      </Button>
      {submitted ? (
        <p className="text-sm leading-7 text-concrete">
          Tu solicitud quedó registrada. Esta versión funciona del lado cliente; aquí puedes conectar un
          endpoint, correo transaccional o CRM más adelante.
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
