# Saturno Publicidad — sitio web

Landing comercial multipágina para **Saturno Publicidad** (Bogotá, Colombia),
construida desde cero con Next.js 16 (App Router), TypeScript, Tailwind CSS 4
y Framer Motion.

## Requisitos

- Node.js 18.18 o superior (probado con Node 22)
- npm

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

### Probar desde el celular (misma red WiFi)

1. Ejecuta `npm run dev`.
2. Identifica la IP local de tu computador (ej. `192.168.0.3`).
3. Si tu IP no es `192.168.0.3`, agrégala en `next.config.ts` dentro de
   `allowedDevOrigins`.
4. Desde el celular, conectado a la misma red, abre
   `http://TU_IP_LOCAL:3000`.

## Producción

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

> `npm run build` descarga las fuentes Outfit e Inter desde Google Fonts en
> tiempo de build (vía `next/font/google`), así que requiere acceso a
> internet en la máquina donde se compile.

## Estructura

```
src/
├── app/            # Rutas: / , /proyectos , /contacto , robots, sitemap
├── components/
│   ├── layout/     # Header, Footer
│   ├── home/       # Secciones de la home
│   ├── proyectos/  # Galería con filtros
│   ├── contacto/   # Info de contacto y tarjeta de WhatsApp
│   └── ui/         # Button, AnimatedSection
├── data/           # site.ts, services.ts, projects.ts (contenido centralizado)
└── lib/            # utils.ts
```

## Contenido editable

Todo el contenido del negocio vive en `src/data/`:

- **`site.ts`** — nombre, eslogan, descripción, WhatsApp, horario, SEO, stats.
- **`services.ts`** — las 8 categorías de servicios (ícono + texto).
- **`projects.ts`** — las 24 imágenes del portafolio, organizadas en grupos
  de 3 por categoría.

## Imágenes

- `public/images/brand/logo.png` — logo real de Saturno Publicidad.
- `public/images/projects/proyecto-01.jpg` … `proyecto-24.jpg` — actualmente
  son **imágenes de marcador de posición** (con el nombre de cada categoría),
  generadas porque el prompt original no incluyó fotografías reales de los
  trabajos. Para usar fotos reales, reemplaza cada archivo manteniendo el
  mismo nombre, o actualiza el campo `image` en `src/data/projects.ts`.

## Canal de contacto

El único canal de contacto del sitio es WhatsApp
(`https://wa.me/573144017412`). No existen enlaces a redes sociales, correo,
teléfono independiente ni mapa, según lo solicitado.
