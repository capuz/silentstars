---
repo: "TheSoraHD/TheLastStoryDecomp"
name: "TheLastStoryDecomp"
description: "The Last Story PAL Decompilation, using decomp-toolkit"
readmeQualityOk: true
url: "https://github.com/TheSoraHD/TheLastStoryDecomp"
language: "C++"
languages: ["C++", "C"]
languagePcts: [56, 40]
stars: 5
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-10-12T14:28:29Z"
lastCommitAt: "2026-12-29T17:41:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 59
maintainers: ["claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/e77ee80420db9484d2636e73b5f21a9bd2696f30a695a76d9309cee69675d1ae/TheSoraHD/TheLastStoryDecomp"
---

The Last Story — Decompilación
==============================

Decompilación de **The Last Story** (Wii, versión europea `SLSP01`). El objetivo es un código C/C++ que,
compilado con los compiladores originales de Metrowerks, produzca un `main.dol` idéntico byte a byte al del juego.

Este repositorio **no contiene** ningún fichero del juego. Para compilarlo hace falta una copia propia del disco
(`orig/SLSP01/sys/main.dol`, SHA-1 `d4275869483fbc681f2ce6eddfbd9742e40c6b64`).

**In short:** a complete, byte-identical decompilation of *The Last Story* (Wii, PAL). Every function and every byte of
data of `main.dol` comes from the C/C++ in this repository. No game files are included: you need your own copy. What is
left is readability: natural code, real types and proven names. The documentation is in Spanish; issues and pull requests
in English are welcome.

Estado
------

A 29 de diciembre de 2026, **terminada en bytes**:

| | |
|---|---|
| Funciones | 18109 / 18109 |
| Código | 100 % |
| Datos | 100 % |
| Unidades enlazadas desde el fuente | 1092 / 1092 |
| `main.dol` | idéntico al original (SHA-1) |
