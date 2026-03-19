const materials = [
  {
    title: "Papeles y recubrimientos",
    lines: ["Texturas finas", "Soft-touch", "Papeles de fibra premium"],
  },
  {
    title: "Técnicas de marca",
    lines: ["Serigrafía limpia", "Impresión DTF", "Aplicación sin logo"],
  },
  {
    title: "Acabados especiales",
    lines: ["Cierre magnético", "Interior EVA", "Contrastes sobrios"],
  },
];

export function MaterialsShowcase() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {materials.map((material, index) => (
        <article
          key={material.title}
          className="rounded-[1.9rem] border border-[rgba(24,20,17,0.08)] bg-[linear-gradient(180deg,rgba(255,255,255,0.72),rgba(240,231,218,0.78))] p-6 shadow-soft"
        >
          <span className="text-[0.68rem] uppercase tracking-[0.32em] text-bronze">0{index + 1}</span>
          <h3 className="mt-4 font-display text-3xl leading-none text-ink">{material.title}</h3>
          <ul className="mt-5 space-y-3 text-sm leading-7 text-concrete">
            {material.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
