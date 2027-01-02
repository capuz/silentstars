---
repo: "JasonXuDeveloper/EasyEcs"
name: "EasyEcs"
description: "High-performance, allocation-free archetype ECS for C# and .NET 10+: game servers, Godot 4 games, simulations and real-time backends. Plain [ForEach] methods become SIMD loops, 0 B per tick. Safe parallelism, change tracking, indexes, saves, Native AOT, and worlds driven from C, Rust, Go and Node."
readmeQualityOk: true
url: "https://github.com/JasonXuDeveloper/EasyEcs"
homepage: "https://ecs.xgamedev.net"
language: "C#"
languages: ["C#"]
languagePcts: [99]
topics: ["archetype", "csharp", "dotnet", "ecs", "entity-component-system", "game-server", "gamedev", "high-performance", "native-aot", "source-generator"]
stars: 50
forks: 5
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2025-01-19T10:08:08Z"
lastCommitAt: "2027-01-02T10:42:51Z"
lastReleaseAt: "2027-01-02T08:26:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 63
maintainers: ["JasonXuDeveloper"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/918949731/abd81624-1a5a-4b4d-858e-8552384fd7cf"
discussionCount: 2
---

# EasyEcs

**EasyEcs is a high-performance archetype Entity Component System (ECS) for C# and .NET 10 and later**, for anything
that updates many entities every frame or tick: game servers, Godot 4 games, simulations and real-time backends.

- **Fast without tricks in your code.** You write a plain C# method for one entity. A source generator runs it over
  many entities at once: up to 16 per CPU instruction (SIMD) where the work is arithmetic.
- **No GC pauses from the ECS.** Once warmed up, EasyEcs creates no garbage while your game or server runs.
- **Mistakes fail the build.** A bundled analyzer finds them as you type and offers the fix.

One update of **100,000 entities** through nine game systems takes **717 μs** (about 4% of a frame at 60 fps) and creates **no garbage**. In 42 head-to-head benchmarks against Friflo.Engine.ECS, Arch and DefaultEcs,
EasyEcs is faster in 37, within the measurement error in 2 and slower in 3
([full comparison](https://ecs.xgamedev.net/en/docs/comparison#feature-by-feature)).
