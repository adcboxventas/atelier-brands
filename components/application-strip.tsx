const applications = [
  "Cajas para presentación de proyectos arquitectónicos",
  "Estuches para propuestas de ingeniería civil",
  "Kits premium para desarrollos inmobiliarios",
  "Presentaciones corporativas para dirección y ventas",
];

export function ApplicationStrip() {
  return (
    <div className="rounded-[2rem] border border-[rgba(24,20,17,0.08)] bg-[#181411] px-6 py-8 text-ivory shadow-float">
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-bronze">Aplicaciones estratégicas</p>
          <h3 className="mt-3 font-display text-4xl leading-none">
            Pensado para sectores donde la presentación comunica valor.
          </h3>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {applications.map((application) => (
            <div key={application} className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4 text-sm leading-7 text-white/75">
              {application}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
