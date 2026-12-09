---
repo: "Arakuma-Studio/JasperEngine"
name: "JasperEngine"
description: "Open-source 2D/3D game engine with a Unity-style editor, Lua and C++ scripting, and exports to Windows, macOS, Linux, Android, iOS and the web."
readmeQualityOk: true
url: "https://github.com/Arakuma-Studio/JasperEngine"
homepage: "https://jaspergameengine.com/"
language: "C++"
languages: ["C++"]
languagePcts: [70]
topics: ["cpp", "cross-platform", "ecs", "game-development", "game-engine", "gamedev", "lua"]
stars: 180
forks: 41
openIssues: 5
closedIssues: 502
watchers: 6
contributors: 6
recentReleases: 7
createdAt: "2026-09-29T22:22:28Z"
lastCommitAt: "2026-12-09T16:29:24Z"
lastReleaseAt: "2026-12-09T06:16:48Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 99
undervaluedScore: 37
maintainers: ["JasperRaccoon", "jasper-ci-bot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b1485647759cc8ec092f267936089092fe3def6e092f830048a8babcce5e894d/Arakuma-Studio/JasperEngine"
fundingLinks: ["GITHUB:https://github.com/Arakuma-Studio"]
---

> **Note**
>
> JasperEngine is in active development. The downloads are nightly builds of `main`, previews rather than stable releases. Formats are versioned and migrated, so projects keep opening as the engine moves.

## Why JasperEngine

- **Feels like Unity.** Hierarchy, Inspector, Project, Console, Scene and Game views, Prefabs, the menus and the shortcuts you already know, with undo on every edit. Names follow Unity's, and [a glossary](https://github.com/Arakuma-Studio/JasperEngine/blob/HEAD/docs/unity-glossary.md) maps the rest.
- **One engine for 2D and 3D.** Sprites, tilemaps and 2D lights with normal maps, or PBR meshes, terrain and cascaded shadows: one editor and one runtime for both.
- **Lua or C++, your choice.** Both get Unity's MonoBehaviour lifecycle, coroutines and collision callbacks. Lua needs no compile step; C++ compiles into the game.
- **Runs everywhere.** Six export targets on five graphics backends through [sokol-gfx](https://github.com/floooh/sokol): no compute shaders, no SSBOs, nothing a phone or a browser lacks.
