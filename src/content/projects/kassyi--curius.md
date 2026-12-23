---
repo: "kassyi/Curius"
name: "Curius"
description: "Curius: compile C# GPU kernels to CUDA C++ ahead of time with nvcc"
readmeQualityOk: true
url: "https://github.com/kassyi/Curius"
language: "C#"
languages: ["C#"]
languagePcts: [89]
topics: ["csharp", "cuda", "dotnet", "gpu", "roslyn", "source-generator", "transpiler"]
stars: 6
forks: 1
openIssues: 645
closedIssues: 1061
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-08-22T17:16:20Z"
lastCommitAt: "2026-12-23T10:45:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 50
maintainers: ["kassyi"]
openGraphImageUrl: "https://opengraph.githubassets.com/57665ada70cfda43d9fa14b5e3006d5bbafb973586145d6ba2b4ace9ac4011f1/kassyi/Curius"
---

# Curius — C# to CUDA

**A zero-overhead C#-to-CUDA AOT transpiler. Write bare-metal GPU kernels in standard C#.**

**Highlights:**
- **Zero-Allocation Architecture:** 100% value-type (`struct`) driven, absolutely no garbage collection overhead on the device.
- **10.7x Speedup vs CPU:** Outperforms standard `System.Numerics` + PLINQ by over 10.7x in vectorized data processing, achieving 109+ Million elements/sec on a single GPU.
- **Multi-Precision Compute:** 4 million digits of pi in 9.2 s end to end, base conversion included (about 430,000 digits/s); the Chudnovsky binary splitting phase alone runs at about 1.6 million digits/s (RTX 3070 Ti, `Kassyi.Curius.Benchmarks gpu-pi 4000000`).

**Open bugs** (milestones M1–M3, redrawn daily by [bug-curve.yml](https://github.com/kassyi/Curius/blob/HEAD/.github/workflows/bug-curve.yml)):

---

## What is Curius?

Curius isn't a general-purpose language or a heavy runtime wrapper. It's a high-performance **GPU compute dialect** embedded directly into the .NET ecosystem.

Using Microsoft's Roslyn compiler as a front-end, Curius lets you write bare-metal GPU kernels with the type safety and tooling of C# (Visual Studio, Rider, IntelliSense).
