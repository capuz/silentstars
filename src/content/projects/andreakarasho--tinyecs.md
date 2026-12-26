---
repo: "andreakarasho/TinyEcs"
name: "TinyEcs"
description: "A tiny bevy-like archetype-style ECS library for dotnet"
readmeQualityOk: true
url: "https://github.com/andreakarasho/TinyEcs"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["data-oriented-design", "ecs", "entity-component-system", "csharp", "dotnet"]
stars: 155
forks: 3
openIssues: 6
closedIssues: 9
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2022-12-30T08:12:38Z"
lastCommitAt: "2026-12-26T12:00:13Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 92
undervaluedScore: 39
maintainers: ["andreakarasho"]
openGraphImageUrl: "https://opengraph.githubassets.com/a8581e4c6494af510e5947a196ca082e6985051cde57537ae1fc40cc3f9eb317/andreakarasho/TinyEcs"
---

# TinyEcs
TinyEcs: a high-performance, reflection-free entity component system (ECS) framework for .NET with Bevy-inspired scheduling.

## Key Features

-   **Reflection-free**: No `GetType()` or runtime reflection - perfect for NativeAOT/bflat
-   **Zero allocations**: Designed for minimal GC pressure in hot paths
-   **Cache-friendly**: Archetype-based storage for optimal memory layout
-   **Thread-safe**: Deferred command system with parallel execution support
-   **Modern scheduling**: Bevy-inspired App, stages, system parameters, and plugins
-   **Change detection**: Built-in tick tracking with `Changed<T>` and `Added<T>` filters
-   **Component bundles**: Group related components for cleaner entity spawning
-   **Observer system**: React to entity lifecycle events (spawn, despawn, component changes)
-   **State management**: Enum-based state transitions with OnEnter/OnExit systems
-   **Asset loading**: Images, shaders, fonts, sounds, models and your own files, read in the background (`AssetServer`)
-   **Rendering**: Sprites, 2D meshes, 3D with light, shadows, a sky, an atmosphere and fog, glTF models that move, tile maps, glass, reflections, decals, light probes, bloom,…
