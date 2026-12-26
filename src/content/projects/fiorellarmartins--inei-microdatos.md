---
repo: "fiorellarmartins/inei-microdatos"
name: "inei-microdatos"
description: "Acceso programático al portal de microdatos del INEI Perú / Programmatic access to INEI Peru's microdata portal"
readmeQualityOk: true
url: "https://github.com/fiorellarmartins/inei-microdatos"
homepage: "https://pypi.org/project/inei-microdatos/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["inei", "enaho", "endes", "microdata", "open-data", "peru", "python", "statistics"]
stars: 24
forks: 3
openIssues: 4
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2026-03-31T16:22:31Z"
lastCommitAt: "2026-12-26T23:43:21Z"
lastReleaseAt: "2026-12-10T20:30:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 76
undervaluedScore: 29
maintainers: ["fiorellarmartins", "MichaelSuarez0"]
openGraphImageUrl: "https://opengraph.githubassets.com/21abdfbbe0c1497625e0aff8d8e879c7538adf0de8f8cb0c638ec1bc47102eba/fiorellarmartins/inei-microdatos"
fundingLinks: ["KO_FI:https://ko-fi.com/fiorellarmartins"]
---

# inei-microdatos

Acceso programático al [portal de microdatos del INEI](https://proyectos.inei.gob.pe/microdatos/). Descarga microdatos de encuestas, censos y documentación sin navegar los dropdowns del portal.

El portal alberga **67 encuestas**, **5,900+ módulos descargables** y **8,100+ archivos de documentación** desde 1994 hasta 2025 — incluyendo encuestas de hogares (ENAHO), encuestas demográficas y de salud (ENDES), encuestas de empleo (EPEN), censos agropecuarios (CENAGRO), encuestas económicas (EEA) y decenas más.

Incluye un **índice de variables** pre-construido con **551,000+ variables** de 3,700+ módulos que permite buscar variables por nombre o descripción sin descargar datos.

[English version below](#english)

---

## El problema

El portal de microdatos del INEI es una aplicación ASP antigua con dropdowns en cascada vía AJAX. No hay API. Descargar un solo módulo requiere 4 clicks. Descargar una encuesta completa a través de los años requiere cientos. El portal usa codificación Windows-1252 con secuencias de escape estilo JavaScript que rompen los clientes HTTP estándar.

Este paquete maneja todo eso.
