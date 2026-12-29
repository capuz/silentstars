---
repo: "vidextreme/xge"
name: "xge"
description: "XGE, a modular C++20 game engine exploring hierarchical runtime modules, reflection-driven data, DX12/Vulkan render graphs, CoreCLR/NativeAOT scripting, data-oriented components, and extensible editor tooling."
readmeQualityOk: true
url: "https://github.com/vidextreme/xge"
homepage: "https://my-pseudocode-life.blogspot.com/"
language: "C#"
languages: ["C#", "C++"]
languagePcts: [50, 49]
topics: ["coreclr", "game-engine", "nativeaot"]
stars: 21
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-06-02T16:20:55Z"
lastCommitAt: "2026-12-29T23:02:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 44
maintainers: ["vidextreme"]
openGraphImageUrl: "https://opengraph.githubassets.com/f455f83be12a9deff89c8e28a78191a4a3173ee5506259a9e422378175dfcb85/vidextreme/xge"
---

# 🎮 XGE — Cross-Game Engine

A work-in-progress, modular C++20 engine focused on **foundational architecture** and **clean systems engineering** rather than production features. XGE explores a hierarchical module runtime, reflection-driven data, and dual-runtime C# scripting (CoreCLR + NativeAOT) behind a stable C ABI.

> **Work in progress.** Windows (MSVC, .NET 10) is the main platform. The editor also builds and runs on Linux, with the Vulkan renderer. Expect APIs to change.

## Contents

- [Highlights](#highlights)
- [Status](#status)
- [Getting started](#getting-started)
- [Architecture](#architecture)
- [A taste of the API](#a-taste-of-the-api)
- [SampleGame](#samplegame)
- [Repository structure](#repository-structure)
- [Documentation](#documentation)
- [Roadmap](#roadmap)
- [License](#license)

---

## Highlights

- **HSM (Hierarchical Script Modules):** every module (native DLL, CoreCLR or NativeAOT) is a node in one ScriptTree with deterministic parent → child updates. The editor's Modules panel starts, stops, restarts, pauses, steps, adds and removes nodes while xge runs, and saves the tree back as a config.
