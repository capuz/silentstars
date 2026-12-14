---
repo: "rluders/cohors"
name: "cohors"
description: "Modular and extensible architecture designed for creating Real-Time Strategy (RTS) games in Godot 4"
readmeQualityOk: true
url: "https://github.com/rluders/cohors"
homepage: "https://rluders.github.io/cohors/"
language: "GDScript"
languages: ["GDScript", "TypeScript"]
languagePcts: [50, 28]
topics: ["godot", "godot-addon", "godot-plugin", "godotengine", "rts-game"]
stars: 55
forks: 6
openIssues: 74
closedIssues: 29
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2025-01-16T16:57:37Z"
lastCommitAt: "2026-12-14T19:51:52Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded"]
healthScore: 84
undervaluedScore: 30
maintainers: ["rluders"]
openGraphImageUrl: "https://opengraph.githubassets.com/b4d97d170c45a3712ad9b459f51e85cdf5cde9e3a48aa334db80d6614d0c136c/rluders/cohors"
fundingLinks: ["GITHUB:https://github.com/rluders"]
---

&nbsp;·&nbsp;
    &nbsp;·&nbsp;

> **Caution**
>
> **Pre-release.** Cohors has no release yet. The code on `main` is a GDScript prototype that is being
> replaced module by module, **without backward compatibility**, until the first release (`0.1.0`).
> Do not build on it yet.

## What Cohors is

A framework of optional RTS modules — navigation, movement and formations, combat, vision, economy,
production, squads, and abilities — for Godot 4.8 .NET:

- **2D and 3D from day 0**: one simulation on a 2D plane, adapters for `Node2D` and `Node3D`.
- **Entity IDs everywhere**: Node-based heroes and thousands of simulated units share selection,
  commands, vision, and the minimap.
- **Three language tiers**: GDScript for editor and glue, C# for gameplay rules, C++20/GDExtension for
  the heavy kernels (pathfinding, flow fields, spatial hash, steering, grid vision).
- **Editor-first**: Resources, signals, and `EventChannel`s wired in the inspector; debug overlays.
- **Scale target**: 5,000–10,000 units, demonstrated with published benchmarks, not promised.
- **Platforms**: Windows, Linux, macOS, and consoles where the engine allows. No browser or mobile.
