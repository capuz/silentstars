---
repo: "matrix-pitaya/pitaya-engine"
name: "pitaya-engine"
description: "A 3D Game Engine Implemented using C++ and OpenGL Bullet"
originalDescription: "A 3D Game Engine Implemented using C++ and OpenGL Bullet"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/matrix-pitaya/pitaya-engine"
language: "C++"
languages: ["C++", "C"]
languagePcts: [72, 27]
stars: 18
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-01-30T12:36:09Z"
lastCommitAt: "2026-12-19T09:21:17Z"
lastReleaseAt: "2026-05-02T10:35:56Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 33
maintainers: ["matrix-pitaya"]
openGraphImageUrl: "https://opengraph.githubassets.com/f14c111335c252ae622073df487ca5a8397910f02987a82d475455e3ec04c3d8/matrix-pitaya/pitaya-engine"
---

# 🐉 Pitaya Engine (Dragon Fruit Engine)

**Pitaya Engine** is a layered game engine developed in **C++20**. This project aims to build a highly cohesive, loosely coupled underlying framework, implementing modern engine design ideas through clear model abstractions (such as Bootstrap, the Internal system, and the API layer).

---

## 🏗️ Architecture Design

Pitaya adopts a strict layered architecture to ensure that core logic is decoupled from low-level implementation:

* **Application**: Host application layer wrapper, providing the physical program entry point, the `main` function. Its responsibility is extremely lightweight, limited to launching the engine's main loop (Execute).
* **Engine**: Core engine layer, serving as the brain of the engine. It is dedicated to lifecycle master control (Bootstrap / Runtime), the main loop, and centralized registration and scheduling of the underlying Modules.
* **Modules**: Core subsystem layer, providing mutually decoupled, plug-and-play runtime modules, including Time, Renderer management, Physics, Window, Input system, and others.
