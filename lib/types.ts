export type ProductSize = "Carta" | "Doble carta";
export type ProductColor = "Negro" | "Gris" | "Blanco" | "Azul";
export type LogoTechnique = "Sin logo" | "Serigrafía" | "Impresión DTF";

export type ProductVariantOption = {
  size: ProductSize;
  color: ProductColor;
  logoTechnique: LogoTechnique;
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  price: number;
  leadTime: string;
  featured: boolean;
  dimensions: string;
  materials: string[];
  finishes: string[];
  applications: string[];
  benefits: string[];
  images: string[];
  palette: {
    base: string;
    accent: string;
    detail: string;
  };
};

export type CartItem = {
  id: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  variant: ProductVariantOption;
};

export type PortfolioProject = {
  slug: string;
  title: string;
  sector: string;
  summary: string;
  deliverables: string[];
  palette: {
    base: string;
    accent: string;
    detail: string;
  };
};
