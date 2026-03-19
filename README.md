# Atelier Brands

Sitio premium para Atelier Brands, construido con Next.js App Router, TypeScript, Tailwind CSS, componentes base estilo shadcn/ui, Framer Motion y Lucide React.

## Cómo correrlo localmente

1. Instala Node.js 18.18+ o 20+.
2. Instala dependencias:

```bash
npm install
```

3. Inicia desarrollo:

```bash
npm run dev
```

4. Abre [http://localhost:3000](http://localhost:3000).

## Estructura principal

- `app/`: páginas, layout global, SEO y rutas App Router.
- `components/`: UI reutilizable, formularios, catálogo, navegación y bloques premium.
- `lib/data/`: datos mock de productos y portafolio.
- `lib/checkout.ts`: punto de integración futuro para Stripe o Mercado Pago.
- `public/products/`: placeholders editoriales en SVG.

## Decisiones importantes

- Se mantuvieron `index.html`, `styles.css` y `script.js` existentes para no romper la base previa.
- El catálogo ya soporta variantes de tamaño, color y técnica de logo.
- El carrito funciona del lado cliente con `localStorage`.
- Los formularios son funcionales del lado cliente y están listos para conectarse después a un CRM, email o backend.
- La arquitectura está preparada para integrar checkout real con Stripe o Mercado Pago sin rehacer la UI.
