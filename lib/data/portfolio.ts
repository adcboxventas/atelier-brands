import { PortfolioProject } from "@/lib/types";

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "torre-liminal",
    title: "Torre Liminal",
    sector: "Arquitectura residencial",
    summary: "Estuche editorial para una propuesta residencial de alta gama con planos, renders y memoria descriptiva.",
    deliverables: ["Estuche rígido con cierre oculto", "Porta renders interiores", "Insertos para muestras"],
    palette: {
      base: "#171311",
      accent: "#a97742",
      detail: "#f4eadb",
    },
  },
  {
    slug: "infra-nodo",
    title: "Infra Nodo",
    sector: "Ingeniería civil",
    summary: "Caja estructural para licitación ejecutiva con énfasis en orden técnico y lectura corporativa.",
    deliverables: ["Caja doble carta", "Jerarquía gráfica por módulos", "Alojamiento para USB y fichas"],
    palette: {
      base: "#25313c",
      accent: "#916648",
      detail: "#eef1ef",
    },
  },
  {
    slug: "atelier-corporate-suite",
    title: "Corporate Suite",
    sector: "Presentación corporativa",
    summary: "Sistema de presentación para consejo directivo con documentos estratégicos y piezas de marca.",
    deliverables: ["Estuche premium", "Acabado metalizado sutil", "Interior adaptado a varias piezas"],
    palette: {
      base: "#261d18",
      accent: "#b07e49",
      detail: "#f7f1e8",
    },
  },
];
