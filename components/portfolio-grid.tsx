import { portfolioProjects } from "@/lib/data/portfolio";

export function PortfolioGrid() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {portfolioProjects.map((project) => (
        <article
          key={project.slug}
          className="overflow-hidden rounded-[2rem] border border-[rgba(24,20,17,0.08)] bg-[rgba(255,255,255,0.56)] shadow-soft"
        >
          <div
            className="h-64"
            style={{ background: `linear-gradient(145deg, ${project.palette.base}, ${project.palette.accent})` }}
          />
          <div className="space-y-4 p-6">
            <p className="text-xs uppercase tracking-[0.28em] text-bronze">{project.sector}</p>
            <h3 className="font-display text-3xl leading-none text-ink">{project.title}</h3>
            <p className="text-sm leading-7 text-concrete">{project.summary}</p>
            <div className="flex flex-wrap gap-2">
              {project.deliverables.map((deliverable) => (
                <span
                  key={deliverable}
                  className="rounded-full border border-[rgba(24,20,17,0.08)] px-3 py-1 text-xs text-concrete"
                >
                  {deliverable}
                </span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
