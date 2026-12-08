---
repo: "Azzulin/FEW-Recomp"
name: "FEW-Recomp"
description: "Fire Emblem Warriors Recomp"
readmeQualityOk: true
url: "https://github.com/Azzulin/FEW-Recomp"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [65, 28]
stars: 37
forks: 2
openIssues: 8
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-22T18:34:47Z"
lastCommitAt: "2026-12-08T18:03:41Z"
lastReleaseAt: "2026-12-03T11:49:12Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 75
undervaluedScore: 35
maintainers: ["Azzulin", "Xarishark"]
openGraphImageUrl: "https://opengraph.githubassets.com/0ea309e4552f45248e4c1f954525c7c4766fd4ae204b4cd6b7878d93f6a79db5/Azzulin/FEW-Recomp"
---

# FEW Recomp

**[English](#english)** · **[Português](#português)**

## English

Static recompilation of *Fire Emblem Warriors* (Nintendo Switch, update 1.5.0) into a native x86-64 program with
Vulkan rendering, for **Windows**, **Linux** and the **Steam Deck**. The game's ARM64 code is translated to C ahead of
time and compiled with Clang; a runtime implements the Switch side (Horizon kernel, services, NVN/Maxwell GPU over Vulkan,
audio, video, file system). No emulator, no JIT.

> **Important**
>
> **No game files are included** — no dump, keys, translated code or executable, in the repository or in the
> releases. You need your own copy, legally obtained and dumped from your own console: the base game, update
> **1.5.0** and, optionally, the DLCs, plus your `prod.keys`. Instructions for getting those files will not be
> given. The game is built from your files, on your machine; the result is for your own use only.
