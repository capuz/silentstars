---
repo: "Rihen-Universe/Nkentseu"
name: "Nkentseu"
description: "Nkentseu Solution écosystème pour la création de projets Rihen."
readmeQualityOk: true
url: "https://github.com/Rihen-Universe/Nkentseu"
language: "C++"
languages: ["C++"]
languagePcts: [86]
topics: ["africa", "cpp", "cross-platform", "graphics", "no-stl", "opengl", "vulkan", "framework", "sdk"]
stars: 15
forks: 20
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2025-04-02T16:28:52Z"
lastCommitAt: "2026-12-31T11:24:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 90
undervaluedScore: 74
maintainers: ["LeTeguis"]
openGraphImageUrl: "https://opengraph.githubassets.com/b0da261dd752d1f95a0bf12077125129b05bce742a813179fb8750ecd29d53fd/Rihen-Universe/Nkentseu"
---

# Nkentseu Engine Framework

**Nkentseu** est un framework C++ **modulaire, haute performance, cross-platform et
zero-STL** (conteneurs et algorithmes maison), conçu pour les jeux vidéo, la
simulation, la VR/AR/MR, les outils CAO et les applications scientifiques.

- **Langage** : C++17/20, sans dépendance à la STL (allocateurs et conteneurs maison).
- **Plateformes** : Windows · Linux (XLib / XCB / Wayland) · macOS · Android · iOS ·
  Web (Emscripten) · HarmonyOS.
- **Build** : système maison **Jenga** (descripteurs `*.jenga` en Python).
- **Développeur** : Rihen — solo. Langue de travail : français.

> ⚠️ **Statut : en développement actif.** Ce README reflète l'état **réel** du dépôt
> (et non un objectif). Les marqueurs de statut : ✅ livré / 🔶 partiel ou en cours /
> ⏳ planifié, non démarré.

---

## Cloner et construire

```bash
git clone --recurse-submodules https://github.com/Rihen-Universe/Nkentseu.git
cd Nkentseu
jenga build --target NkCanvasDemo
```
