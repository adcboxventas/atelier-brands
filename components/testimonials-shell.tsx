const testimonials = [
  {
    quote: "La presentación transformó la percepción del proyecto desde el primer minuto de reunión.",
    author: "Dirección comercial, firma inmobiliaria",
  },
  {
    quote: "Se sintió más cercano a una edición de diseño que a una entrega técnica convencional.",
    author: "Despacho de arquitectura",
  },
];

export function TestimonialsShell() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {testimonials.map((testimonial) => (
        <article
          key={testimonial.author}
          className="rounded-[1.9rem] border border-[rgba(24,20,17,0.08)] bg-[rgba(255,255,255,0.58)] p-8 shadow-soft"
        >
          <p className="font-display text-3xl leading-tight text-ink">“{testimonial.quote}”</p>
          <p className="mt-4 text-sm uppercase tracking-[0.2em] text-concrete">{testimonial.author}</p>
        </article>
      ))}
    </div>
  );
}
