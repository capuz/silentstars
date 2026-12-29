---
repo: "kxxqva/grifo"
name: "grifo"
description: "Grifo — control de tráfico por aplicación para Windows, gratis y en español."
readmeQualityOk: true
url: "https://github.com/kxxqva/grifo"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 22
forks: 1
openIssues: 2
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-12-26T08:37:43Z"
lastCommitAt: "2026-12-29T05:32:39Z"
lastReleaseAt: "2026-12-28T17:41:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 82
undervaluedScore: 37
maintainers: ["kxxqva"]
openGraphImageUrl: "https://opengraph.githubassets.com/8ab6a2aa826266b718c7174b056c662c4a08a37414127744ecae15dcf161b772/kxxqva/grifo"
fundingLinks: ["CUSTOM:https://github.com/kxxqva/grifo#donar--donate"]
---

# Grifo

**[⬇ Descargar Grifo para Windows](https://github.com/kxxqva/grifo/releases/latest)** · [Todas las versiones](https://github.com/kxxqva/grifo/releases)

Control de ancho de banda por aplicación para Windows, gratis y de código
abierto. Rust nativo (egui, GPU, sin WebView): rápido, ligero, sin telemetría.

## Qué hace
- **Actividad** en vivo por aplicación (ETW), con límites, bloqueo y menú contextual.
  Cabeceras clicables que ordenan por columna y columna **Prioridad** de acceso
  directo entre Lím. subida y Bloqueo: un clic cambia Normal/Alta/Crítica/Baja.
- **Filtros** guardados (nombre, ruta, IP remota, puerto o zona) y apps ocultas.
- **Aplicaciones** conocidas con sus reglas, **Redes** (Internet / red local por separado).
- **Reglas** con programador por horas y días; se reaplican al arrancar.
- **Bloqueador** con modos Permitir / Preguntar / Denegar para apps nuevas.
- **Prioridades** con marcas DSCP (QoS), **Cuotas** diarias o mensuales que limitan, bloquean o avisan.
- **Estadísticas** e **Historial** guardados por día en `~/.grifo` (JSON y CSV).
