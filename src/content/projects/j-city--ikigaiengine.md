---
repo: "J-CITY/IkigaiEngine"
name: "IkigaiEngine"
description: "Cross-platform C++20 game engine for exploring real-time rendering and engine architecture, with an ECS, a render graph, and a built-in scene editor."
readmeQualityOk: true
url: "https://github.com/J-CITY/IkigaiEngine"
language: "C++"
languages: ["C++"]
languagePcts: [80]
topics: ["cpp", "cross-platform", "dlss-frame-generation", "ecs", "emscripten", "entity-component-system", "fsr", "game-engine", "openxr", "pgr"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2020-07-30T12:19:17Z"
lastCommitAt: "2026-12-15T15:06:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 79
undervaluedScore: 63
maintainers: ["J-CITY"]
openGraphImageUrl: "https://opengraph.githubassets.com/bc07a96ec51e83b96a7acc8dab3afc113ba37fb14a72890e060e17ba6e54da66/J-CITY/IkigaiEngine"
---

# Ikigai Engine

Ikigai Engine is a cross-platform C++20 game engine and a learning project for real-time rendering, simulation, and engine architecture. Explore the implementation, open a demo scene in the built-in editor, or swap its rendering pipeline to see how the frame changes.

[Quick start](#quick-start) · [Features](#features) · [Platforms](#platforms) · [Source guide](#source-guide) · [Русский](https://github.com/J-CITY/IkigaiEngine/blob/HEAD/README.ru.md)

## CI

Additional platform builds run on demand.

## Quick start

You’ll need Git, CMake 3.22+, a C++20 toolchain, and internet access for the initial dependency and asset setup. On Windows, install Visual Studio 2022 with the **Desktop development with C++** workload.

```sh
git clone https://github.com/J-CITY/IkigaiEngine.git
cd IkigaiEngine
```

From the repository root, the following commands build the OpenGL version and open the startup cube.

```powershell
.\run.cmd run_vs.py -p win -g opengl --build -t Release
.\out\windows\Release\IkigaiEngine.exe --render-backend=opengl
```
