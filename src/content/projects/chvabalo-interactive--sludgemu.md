---
repo: "chvabalo-interactive/sludgemu"
name: "sludgemu"
description: "Xbox Series X|S compatibility layer for Windows"
readmeQualityOk: true
url: "https://github.com/chvabalo-interactive/sludgemu"
language: "C++"
languages: ["C++"]
languagePcts: [87]
stars: 13
forks: 6
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-11-24T21:24:35Z"
lastCommitAt: "2026-12-26T20:44:43Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 55
maintainers: ["Jaiden051", "heisenberg3945", "Bitekiyo"]
openGraphImageUrl: "https://opengraph.githubassets.com/dfc725ae7468aafa34dd13fb3eb58dfbebdbd53770d088d69c77ffecdc0e92b1/chvabalo-interactive/sludgemu"
---

### Xbox Series X|S compatibility layer for Windows

[Getting started](#getting-started) · [Building from source](#building-from-source) · [Documentation](#documentation) · [Contributing](#contributing)

sludgemu runs Xbox Series X|S code directly on an x64 CPU. It reimplements console APIs on Windows and translates graphics commands and shaders to Direct3D 12.

> **Warning**
>
> **Early development.** No titles are currently considered playable. A title may start but still hang, crash or render incorrectly.

## Getting started

You need **Windows 10 or 11 (x64)**, an **x86-64-v3 CPU** (including AVX2) and a **Direct3D 12 GPU** with feature level 12_1, Shader Model 6.6, mesh shaders, and enhanced barriers.

This repository includes no games or Microsoft GDK code or headers. Use only your own legally obtained, decrypted packages from trusted sources. Title code runs directly in the emulator process, not in a sandbox.
