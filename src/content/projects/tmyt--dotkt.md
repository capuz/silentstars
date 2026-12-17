---
repo: "tmyt/dotkt"
name: "dotkt"
description: "Kotlin/CLR compiler. This compiler vibing with Claude and Codex. Not recommended for production usage."
readmeQualityOk: true
url: "https://github.com/tmyt/dotkt"
language: "C#"
languages: ["C#", "Kotlin"]
languagePcts: [53, 41]
stars: 8
forks: 3
openIssues: 21
closedIssues: 1146
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-07-13T15:18:18Z"
lastCommitAt: "2026-12-17T05:28:45Z"
lastReleaseAt: "2026-10-12T06:46:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 100
undervaluedScore: 63
maintainers: ["tmyt"]
openGraphImageUrl: "https://opengraph.githubassets.com/e6d1af323e50bc5c01289d29ca007762a95ca05c7a448468791d1365b7a754a7/tmyt/dotkt"
---

# DotKt — Kotlin → .NET (CLR) compiler

A compiler that runs **Kotlin on .NET**. It reuses the official Kotlin frontend
(`kotlin-compiler-embeddable` 2.4.21 — Configuration / FIR / Fir2Ir, so resolution and type
checking are the real thing) and replaces only the backend, lowering **Kotlin IR → CIL** that
runs on `dotnet`.

DotKt ships the Kotlin standard library compiled for the CLR (`DotKt.Stdlib`); you reference real
.NET assemblies and call their types directly from Kotlin.
