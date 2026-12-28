---
repo: "lewisdoesstuff/qfv"
name: "qfv"
description: "QFV: A Vulkan-native Xbox Series Translation Layer for Windows Hosts (Nvidia)"
readmeQualityOk: true
url: "https://github.com/lewisdoesstuff/qfv"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 30
forks: 1
openIssues: 13
closedIssues: 2
watchers: 0
contributors: 56
recentReleases: 6
createdAt: "2026-12-21T19:52:41Z"
lastCommitAt: "2026-12-28T13:41:08Z"
lastReleaseAt: "2026-12-26T17:26:16Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 63
undervaluedScore: 36
maintainers: ["lewisdoesstuff", "Aspect12"]
openGraphImageUrl: "https://opengraph.githubassets.com/2d86a13cc0158184a1a2e9da6ad4f09dbfe154e066c2a7ff59266a2100b0b5e9/lewisdoesstuff/qfv"
---

**A native Vulkan runtime on Windows for Xbox Series X|S software.**

[Quick Start](#quick-start) · [Highlights](#highlights) · [Controls & Overlay](#in-game-overlay--controls) · [Requirements](#requirements) · [Documentation](#documentation)

---

> **Important**
>
> **This repository contains no proprietary software, code, or assets.** You must supply your own legally obtained files. QFV is an independent open-source project and is not affiliated with or endorsed by any platform holder, developer, or publisher. See [docs/asset-policy.md](https://github.com/lewisdoesstuff/qfv/blob/HEAD/docs/asset-policy.md).

## Highlights

QFV replaces the older Direct3D 12 backend with a native Vulkan 1.4 renderer. It translates console shaders directly to SPIR-V, uses hardware ray tracing, and pairs them with a fast memory and submission engine for high frame rates and steady pacing.
