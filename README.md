# Portfolio Next.js

Portfolio personal de Nicolás Valenzuela, disponible en [nival.is-a.dev](https://nival.is-a.dev).

Sitio web bilingüe (español / inglés) construido con Next.js 16 (App Router), React 19, TypeScript y Tailwind CSS 4. Además de la página principal, incluye páginas de CV, certificaciones y un formulario de recomendaciones.

## Secciones y páginas

- **Inicio (`/`)**: página única con secciones de hero, proyectos, estadísticas, soluciones, testimonios y contacto.
  - **Hero**: retrato animado con partículas en canvas.
  - **Proyectos**: filtros por categoría, tarjetas animadas, modal de detalle y modal con los workflows de n8n (vista visual y JSON con descarga).
  - **Estadísticas**: métricas dinámicas y modal con las habilidades y la experiencia.
  - **Soluciones**: problemas y resultados, orientados al negocio.
  - **Testimonios**: recomendaciones recibidas.
  - **Contacto**: enlaces de correo, WhatsApp y agenda.
- **CV (`/cv`)**: currículum bilingüe con botón de impresión. Las certificaciones que aparecen salen de `order.json`.
- **Certificaciones (`/certifications`)**: agrupadas por institución, con logo, orden configurable, insignias y enlaces de verificación.
- **Recomendación (`/recommendation`)**: formulario validado que envía el mensaje por WhatsApp.

## Características

- **Bilingüe (ES / EN)**: todo el contenido usa el tipo `LocalizedText` (`{ es: string; en: string }`). El idioma se cambia desde la barra de navegación.
- **Tema claro y oscuro** con `next-themes`.
- **Animaciones** con Framer Motion y GSAP.
- **Scroll suave** con Lenis.
- **Accesibilidad**: diálogos con Radix UI, etiquetas ARIA, foco visible y tokens de contraste.
- **SEO centralizado** en `lib/site/pages.ts`: metadatos, URLs canónicas, Open Graph y Twitter Cards.
- **Rendimiento**: componentes dinámicos, `next/image`, `next/link` y fuentes optimizadas con `next/font`.

## Tecnologías

- [Next.js 16](https://nextjs.org/) (App Router + Turbopack)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Framer Motion](https://motion.dev/), [GSAP](https://gsap.com/) y [Lenis](https://lenis.darkroom.engineering/)
- [Radix UI](https://www.radix-ui.com/) y [lucide-react](https://lucide.dev/) / [react-icons](https://react-icons.github.io/react-icons/)
- [Vitest](https://vitest.dev/) para tests

## Requisitos

- Node.js 20 o superior
- npm

## Uso

1. Clona el repositorio:
   ```bash
   git clone https://github.com/Beto18v/portfolio-next.js.git
   cd portfolio-next.js
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Configura las variables de entorno (opcional):
   ```bash
   cp .env.example .env
   ```
   - `NEXT_PUBLIC_GA_ID`: ID de medida de Google Analytics 4 (por ejemplo `G-XXXXXXXXXX`). Si está vacío, no se carga analítica.

4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación de producción |
| `npm run start` | Sirve la build de producción |
| `npm run lint` | ESLint |
| `npm test` | Tests con Vitest |

## Estructura del proyecto

```
app/                    Rutas y layouts (/, /cv, /certifications, /recommendation)
components/sections/    Secciones de la página principal
components/shared/      Navegación, footer, tema, idioma, animaciones compartidas
lib/site/               Contenido y configuración del sitio por dominio
lib/get-certifications.ts  Lectura y orden de certificaciones desde disco
lib/cv-data.ts          Datos del CV
public/                 Imágenes, badges y certificaciones (PDF y logos)
data/workflows/         JSON de los workflows de n8n
tests/                  Tests unitarios con Vitest
```

## Editar contenido

- **Proyectos**: cada proyecto vive en `lib/site/projects/{categoría}/{archivo}.ts` y se re-exporta desde `lib/site/projects/index.ts`.
- **Textos y etiquetas**: `lib/site/` (`hero.ts`, `labels.ts`, `sections.ts`, etc.). Todo texto visible debe definir `es` y `en`.
- **Certificaciones**: crea una carpeta por institución en `public/certifications/` con los PDF. El orden, las insignias, los extras sin PDF y la selección del CV se configuran en `public/certifications/order.json`. Los logos van en `public/certifications/logos/{slug}-logo.png`.
- **Workflows de n8n**: JSON en `data/workflows/` y su configuración en `lib/n8n-workflows.ts`.

## Tests

```bash
npm test
```

Los tests cubren:

- La lógica de `lib/get-certifications.ts` (orden de grupos y certificaciones, caída a orden alfabético si `order.json` falla, insignias, extras, logos y selección del CV).
- La integridad de los datos del sitio: textos bilingües completos, IDs de proyecto únicos, secciones válidas e imágenes existentes.

## Convenciones

Antes de dar un cambio por terminado, ejecuta:

```bash
npx tsc --noEmit
npm run build
npm run lint
```

Consulta [`AGENTS.md`](AGENTS.md) para las reglas completas del repositorio (commits, sin emojis en la interfaz, bilingüe obligatorio, modularidad y rendimiento).

## Despliegue

La build genera las páginas estáticas (SSG). Se puede desplegar directamente en Vercel o en cualquier plataforma compatible con Next.js. Define `NEXT_PUBLIC_GA_ID` en el panel de la plataforma si quieres analítica en producción.
