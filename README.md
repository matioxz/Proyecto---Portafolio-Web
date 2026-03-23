# Portfolio QA - Matias Almeida

Portfolio bilingue (ES/EN) construido con Next.js + TypeScript + Tailwind + Framer Motion.

## Stack
- Next.js 15
- TypeScript
- Tailwind CSS
- Framer Motion

## Instalacion
1. Abre terminal en `C:\Users\matic\portfolio-web`
2. Instala dependencias:

```bash
npm install
```

## Ejecucion local

```bash
npm run dev
```

Abrir en `http://localhost:3000`.

## Build estatico

```bash
npm run build
```

El resultado para deploy estatico queda en la carpeta `out/`.

## Deploy en GitHub Pages
1. Crea un repositorio y sube el proyecto.
2. Ejecuta `npm run build`.
3. Publica el contenido de `out/` en la rama `gh-pages` (o configura Pages para servir desde esa carpeta).
4. En GitHub Pages, selecciona la rama/fuente configurada.

Si necesitas `basePath` por nombre de repo, ajusta `next.config.mjs`.

## Personalizacion rapida
- Texto ES: `content/es.ts`
- Texto EN: `content/en.ts`
- Links reales (LinkedIn, GitHub, CV, etc): `content/index.ts`
- Metricas y nuevos proyectos: `content/es.ts` y `content/en.ts` en `caseStudies`
- Template para nuevos proyectos: `content/project-metrics-template.json`
- Estilo visual global: `app/globals.css` y `tailwind.config.ts`

## Modelo escalable de metricas
Cada case study usa este esquema:
- `testCasesTotal`
- `testCasesPassed`
- `testCasesFailed`
- `bugsTotal`
- `bugsBySeverity`
- `endpointsTested` o `modulesCovered`
- `evidenceCount`

Los totales globales se calculan automaticamente en `lib/metrics.ts`.

## Placeholders pendientes
- CV ES/EN
- LinkedIn
- GitHub
- Email
- WhatsApp
- Links a documentos/evidencias por case study

## Roadmap sugerido (2-3 dias)
1. Dia 1: completar links reales y ajustar copy final.
2. Dia 2: cargar evidencias reales y validar metrica por documento.
3. Dia 3: refinamiento UI/UX mobile + deploy final.

## Notas
- No se inventa experiencia de automatizacion.
- Playwright se presenta como aprendizaje en progreso.
- Feedback profesional se mantiene sin testimonios ficticios.
