# Portfolio QA - Matias Almeida

Portfolio profesional de QA Engineer (Semi Senior) con enfoque visual premium, bilingue (ES/EN) y arquitectura simple basada en JSON.

El objetivo del sitio es mostrar experiencia real en testing funcional y no funcional, casos de estudio con metricas claras y una experiencia moderna orientada a recruiters.

## Demo
- Repositorio: `https://github.com/matioxz/Proyecto---Portafolio-Web`
- LinkedIn: `https://www.linkedin.com/in/matias-almeida-ab30b71a7/`

## Tech Stack
- Next.js 15
- TypeScript
- Tailwind CSS
- Framer Motion

## Caracteristicas principales
- UI oscura, moderna y premium.
- Hero de alto impacto con jerarquia tipografica fuerte.
- Seccion de proyectos tipo showcase (no dashboard clasico).
- Skills con animaciones suaves e interaccion visual.
- Seccion AI in QA para mostrar uso estrategico de IA.
- Contacto rapido con links directos (LinkedIn, GitHub, Gmail, WhatsApp).
- Contenido en espanol e ingles.

## Arquitectura de contenido (simple y escalable)
No hay backend ni CMS. Todo se mantiene en archivos de contenido:

- `content/es.ts`: textos y proyectos en espanol.
- `content/en.ts`: textos y proyectos en ingles.
- `content/index.ts`: links globales (LinkedIn, GitHub, email, WhatsApp, CV).
- `content/project-metrics-template.json`: plantilla para crear nuevos proyectos.

Agregar o editar un proyecto es directo: actualizar `caseStudies` en `es.ts` y `en.ts`.

## Estructura del proyecto
- `app/`: paginas y estilos globales.
- `components/`: componentes visuales reutilizables.
- `content/`: textos, links y data de proyectos.
- `lib/`: utilidades de links y metricas.
- `public/`: assets estaticos (mockups, imagenes).

## Instalacion
```bash
npm install
```

## Ejecucion local
```bash
npm run dev
```
Abrir en: `http://localhost:3000`

## Build de produccion
```bash
npm run build
```

## Export estatico
El build exporta version estatica para deploy en la carpeta:
- `out/`

## Deploy rapido (GitHub Pages)
1. Ejecutar `npm run build`.
2. Publicar el contenido de `out/` en `gh-pages` (o configurar Pages segun tu flujo).
3. Si usas nombre de repo como base path, ajustar `next.config.mjs`.

## Personalizacion rapida
- Cambiar copy del hero/sobre mi: `content/es.ts` y `content/en.ts`
- Actualizar links de contacto: `content/index.ts`
- Ajustar estilo global: `app/globals.css`
- Modificar look and feel de componentes: `components/*`

## Metricas por proyecto
Cada case study mantiene metrica QA consistente:
- `testCasesTotal`
- `testCasesPassed`
- `testCasesFailed`
- `bugsTotal`
- `bugsBySeverity`
- `modulesCovered` o `endpointsTested`
- `evidenceCount`

Los calculos agregados se centralizan en `lib/metrics.ts`.

## Proyectos QA vinculados
- DemoBlaze QA: `https://github.com/matioxz/Demoblaze-QA`
- PokeAPI QA: `https://github.com/matioxz/POKEAPI-QA`

## Estado actual
- Diseno visual premium aplicado.
- Contacto configurado con apertura en nueva pestana.
- Email configurado para abrir Gmail compose.
- Repositorios de casos de estudio enlazados.
