import { Product } from "@/lib/types";

export const productSizes = ["Carta", "Doble carta"] as const;
export const productColors = ["Negro", "Gris", "Blanco", "Azul"] as const;
export const logoTechniques = ["Sin logo", "Serigrafía", "Impresión DTF"] as const;

export const products: Product[] = [
  {
    slug: "estuche-axis-signature",
    name: "Estuche Axis Signature",
    category: "Presentación arquitectónica",
    shortDescription: "Estuche rígido con presencia editorial para memorias técnicas, renders y muestras clave.",
    description:
      "Diseñado para despachos y desarrolladores que necesitan una presentación impecable desde el primer contacto. Axis Signature combina estructura rígida, apertura precisa y acabados sobrios para elevar la percepción del proyecto.",
    price: 1890,
    leadTime: "Entrega estimada de 7 a 10 días hábiles",
    featured: true,
    dimensions: "Carta y doble carta",
    materials: ["Cartón rígido de alta densidad", "Papel texturizado premium", "Interior laminado protector"],
    finishes: ["Aplicación de serigrafía o DTF", "Cierre magnético oculto", "Forro interior tono marfil"],
    applications: ["Proyectos arquitectónicos", "Presentaciones ejecutivas", "Entregables para inversionistas"],
    benefits: ["Protege documentación sensible", "Refuerza la percepción de valor", "Se adapta a branding corporativo"],
    images: ["/products/axis-1.svg", "/products/axis-2.svg", "/products/axis-3.svg"],
    palette: {
      base: "#1b1714",
      accent: "#a97843",
      detail: "#f2eadf",
    },
  },
  {
    slug: "caja-monolith-brief",
    name: "Caja Monolith Brief",
    category: "Ingeniería civil",
    shortDescription: "Caja de línea para propuestas de obra, licitaciones y presentaciones institucionales.",
    description:
      "Una caja con gesto arquitectónico, creada para ordenar planos, fichas y soportes impresos con una estética sobria. Monolith Brief ofrece una base premium para compras inmediatas sin perder carácter de marca.",
    price: 2150,
    leadTime: "Entrega estimada de 8 a 12 días hábiles",
    featured: true,
    dimensions: "Carta y doble carta",
    materials: ["Cartón rígido estructural", "Recubrimiento soft-touch", "Guardas interiores reforzadas"],
    finishes: ["Sin logo o personalización frontal", "Canto reforzado", "Interior modular"],
    applications: ["Propuestas de ingeniería", "Kits corporativos", "Entregas comerciales premium"],
    benefits: ["Orden visual impecable", "Sensación táctil superior", "Compatible con personalización progresiva"],
    images: ["/products/monolith-1.svg", "/products/monolith-2.svg", "/products/monolith-3.svg"],
    palette: {
      base: "#2d3239",
      accent: "#8a6b4a",
      detail: "#f3efe9",
    },
  },
  {
    slug: "estuche-vault-edition",
    name: "Estuche Vault Edition",
    category: "Presentación corporativa",
    shortDescription: "Formato premium para carpetas, USB, muestras y material ejecutivo en una sola pieza.",
    description:
      "Vault Edition está pensado para presentaciones donde cada elemento debe sentirse curado. Su interior se presta a configuraciones mixtas y lo convierte en una excelente base para marcas que desean una solución de línea con acabado de lujo.",
    price: 2490,
    leadTime: "Entrega estimada de 10 a 12 días hábiles",
    featured: false,
    dimensions: "Carta y doble carta",
    materials: ["Cartón rígido extra firme", "Papel italiano texturizado", "Alojamiento interior en EVA"],
    finishes: ["Serigrafía fina", "Impresión DTF en bajo contraste", "Esquinas de precisión"],
    applications: ["Presentaciones corporativas", "Kits de ventas premium", "Entregas institucionales"],
    benefits: ["Interior configurable", "Lectura visual limpia", "Ideal para alto nivel ejecutivo"],
    images: ["/products/vault-1.svg", "/products/vault-2.svg", "/products/vault-3.svg"],
    palette: {
      base: "#22303a",
      accent: "#9a6d44",
      detail: "#eef0ed",
    },
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
