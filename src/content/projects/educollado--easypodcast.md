---
repo: "educollado/EasyPodcast"
name: "EasyPodcast"
description: "Plataforma libre y autohospedada para publicar y gestionar uno o varios podcasts. Incluye web propia, feed RSS, estadísticas, páginas, usuarios y API; funciona con PHP y SQLite y está disponible en 9 idiomas."
readmeQualityOk: true
url: "https://github.com/educollado/EasyPodcast"
homepage: "https://www.easypodcast.eu"
language: "PHP"
languages: ["PHP"]
languagePcts: [88]
topics: ["cms", "podcast", "podcasting", "self-hosted", "selfhosted"]
stars: 27
forks: 4
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-02-11T19:36:15Z"
lastCommitAt: "2026-12-23T10:41:01Z"
lastReleaseAt: "2026-03-05T18:40:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 58
maintainers: ["educollado", "dependabot[bot]", "lumanz"]
openGraphImageUrl: "https://opengraph.githubassets.com/16e62c5b60f0f87bc543f96892cf0aa21de3b0f6799d51fcc3b4616bdd284ca7/educollado/EasyPodcast"
---

# EasyPodcast

Aplicación en **PHP + SQLite** para publicar un podcast con web pública, feed RSS, SEO y panel de administración. Sin dependencias externas ni composer.

> 📘 **[Manual de usuario de EasyPodcast](https://github.com/educollado/EasyPodcast/blob/HEAD/MANUAL_USUARIO.md)**
>
> Guía paso a paso para configurar el canal, publicar capítulos y utilizar todas las herramientas del panel.

> 🧭 **[Mejoras propuestas y hoja de ruta](https://github.com/educollado/EasyPodcast/blob/HEAD/ROADMAP.md)**
>
> Ideas pendientes de evaluación para futuras versiones.

---

## Instalación con instalador automático (Opción recomendada)

La forma más sencilla de instalar EasyPodcast: un único archivo PHP que descarga la última release desde GitHub, la extrae en el servidor y crea la base de datos SQLite, todo desde el navegador sin acceso SSH.

**Requisitos**

| Componente | Mínimo |
|---|---|
| PHP | 8.0+ |
| Extensiones PHP | `pdo_sqlite`, `sqlite3`, `fileinfo`, `xmlwriter`, `zip`, `gd`, `curl` |
| Servidor | Apache con `mod_rewrite` |
| Directorio de instalación | Escribible por el servidor web |

**Pasos**
