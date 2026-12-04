---
repo: "ClubTECLA/CimAlert"
name: "CimAlert"
description: "CimAlert es una applicacion para el reporte de incidentes que posiblemente sucederán debido a El Niño."
readmeQualityOk: true
url: "https://github.com/ClubTECLA/CimAlert"
language: "TypeScript"
languages: ["TypeScript", "Go"]
languagePcts: [64, 33]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 12
recentReleases: 0
createdAt: "2026-09-14T08:58:22Z"
lastCommitAt: "2026-12-04T03:43:18Z"
status: "thriving"
tags: []
healthScore: 89
undervaluedScore: 42
maintainers: ["Lalex1611", "Chuponsitoo", "el-algo"]
openGraphImageUrl: "https://opengraph.githubassets.com/b0d0c4b4c6596ca392a7ef6e8110932afd8c7ab87f9b75ed2bbd4c5b4a02835b/ClubTECLA/CimAlert"
---

# CimAlert

Plataforma para reportar incidencias en Baja California. Monorepo con backend en Go, frontend web en React + Vite, y app móvil en Expo.

## Estructura del proyecto

```
cimalert/
├── backend/          # API en Go
├── frontend-web/      # App web en React + Vite (pnpm workspace)
├── frontend-mobile/   # App móvil en Expo / React Native
├── shared/            # Código compartido (tipos, contratos de API)
├── nginx/              # Proxy reverso para el entorno de Docker
├── docker-compose.yml
└── .env.example
```

## Requisitos previos

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Go 1.23+](https://go.dev/dl/) (para desarrollar el backend fuera de Docker)
- [Node.js 20+](https://nodejs.org/) y [pnpm](https://pnpm.io/installation) (para el frontend web)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (solo si vas a trabajar en `frontend-mobile`)

## Configuración inicial

1. Clona el repo:
   ```bash
   git clone https://github.com/ClubTECLA/CimAlert.git
   cd cimalert
   ```
