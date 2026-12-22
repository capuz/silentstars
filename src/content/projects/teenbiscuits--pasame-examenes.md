---
repo: "TeenBiscuits/Pasame-Examenes"
name: "Pasame-Examenes"
description: "Plataforma para practicar preguntas de exámenes y recopilatorios de las asignaturas de la FIC"
readmeQualityOk: true
url: "https://github.com/TeenBiscuits/Pasame-Examenes"
homepage: "https://pe.pablopl.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["examenes", "fic", "gei", "react", "udc", "tailwindcss", "hacktoberfest", "universidad", "tanstack", "tanstack-start"]
stars: 23
forks: 1
openIssues: 20
closedIssues: 32
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-06-09T10:50:37Z"
lastCommitAt: "2026-12-22T12:49:05Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 91
undervaluedScore: 43
maintainers: ["TeenBiscuits", "maiteegonzaalez"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1263874111/f56b9b3d-1bae-4b0a-948e-4c088fe9fd2b"
---

# <a href="https://pe.pablopl.dev/?utm_source=github-readme&utm_medium=social&utm_campaign=public-launch"><img src="https://raw.githubusercontent.com/TeenBiscuits/Pasame-Examenes/refs/heads/main/public/favicon.svg" alt="" align="left" width="40" height="40"></a> Pásame Exámenes

La aplicación permite:

- practicar por tema o por examen;
- revisar respuestas, puntuación y progreso;
- estudiar en español, galego o inglés;
- consultar preguntas con Markdown, fórmulas y contenido multimedia.

## Arquitectura

La aplicación usa las APIs de React con TanStack Redact como runtime, TanStack Start, TanStack Router, Vite y TypeScript.

Home y las páginas públicas de asignatura generan su HTML durante el build para que los buscadores puedan leer su contenido. Las rutas de práctica y examen se cargan de forma interactiva en el navegador.

## Desarrollo local

### Requisitos

- Node.js
- pnpm

### Instalar y arrancar

```bash
pnpm install
pnpm dev
```

La aplicación queda disponible en [http://localhost:3000](http://localhost:3000).

`pnpm dev` genera antes las estadísticas de contenido y las imágenes OG necesarias para la aplicación.
