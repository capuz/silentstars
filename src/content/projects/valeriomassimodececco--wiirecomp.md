---
repo: "ValerioMassimoDeCecco/wiirecomp"
name: "wiirecomp"
description: "Universal Wii Static Recompiler (AOT) and Windows Native DirectX 12 Runtime"
readmeQualityOk: true
url: "https://github.com/ValerioMassimoDeCecco/wiirecomp"
language: "C++"
languages: ["C++"]
languagePcts: [87]
stars: 12
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-23T12:35:19Z"
lastCommitAt: "2026-12-22T20:11:36Z"
lastReleaseAt: "2026-12-22T15:14:45Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 50
maintainers: ["ValerioMassimoDeCecco", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d208a95b309dadee4af1bbe3cd6dfea0b89cb747495d0d34a906ba64d120a346/ValerioMassimoDeCecco/wiirecomp"
---

# Wii Native Porting System (WiiRecomp)

> **Status: experimental.** WiiRecomp translates the PowerPC 750CL machine code of a Wii
> executable (`.dol`) into C++ and runs it on Windows and Linux inside a runtime that reimplements
> memory, GPU, audio, IOS and input. The game's instructions execute as native x86-64 code: there is no
> PowerPC instruction interpreter on the hot path. **GPU, audio DSP and IOS are not native**:
> they are reimplemented at a high level (HLE) or emulated in software
> ([What actually runs](#-what-actually-runs)).
> The project does **static (AOT) recompilation only**: there is no JIT path and no "2-click"
> compiler-free conversion. A single commercial title (FIFA 15) has been brought to gameplay.
> Limitations: [Known limitations](#-known-limitations) ·
> [docs/COMPATIBILITY.md](https://github.com/ValerioMassimoDeCecco/wiirecomp/blob/HEAD/docs/COMPATIBILITY.md).

Declared goal: games built on the RVL SDK; support is currently limited to the reference title.

The project also includes **WiiRecomp Studio**, a modern Windows and Linux desktop GUI with drag & drop and
a real-time operations console.
