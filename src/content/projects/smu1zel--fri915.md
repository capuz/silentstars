---
repo: "Smu1zel/Fri915"
name: "Fri915"
description: "An open-source, alternative Windows WDDM 1.1 driver for legacy Gen 3 Intel Graphics hardware (GMA 900, 950, 3100, etc)."
readmeQualityOk: true
url: "https://github.com/Smu1zel/Fri915"
language: "C++"
languages: ["C++", "C"]
languagePcts: [67, 31]
stars: 21
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 1
createdAt: "2026-12-01T22:53:23Z"
lastCommitAt: "2026-12-29T17:36:33Z"
lastReleaseAt: "2026-12-29T07:55:00Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 39
maintainers: ["TheBobPony", "EAZYBLACK", "Smu1zel"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d08808da564c41c9a0e7c7e3703b51a4d493a835d2ef453e973abb0cd6606fc/Smu1zel/Fri915"
---

# Fri915

Fri915 (fry-i915 or free-915; take your pick) is a fully open-source, 3D-accelerated, WDDM 1.1 graphics driver for the Intel i915 graphics hardware series (GMA 900, 950, 3100, 3150). Windows Vista runs it as a WDDM 1.0 driver, Aero included (tested with 64-bit Vista SP2 on a GMA 3100; 32-bit Vista is untested).

## Why?
Intel's proprietary drivers for this series of hardware are notorious for being pretty poor. The final ones removed whatever OpenGL support they had (GL 1.4), their vertex shader emulation is slow, Windows 10 and 11 have DWM consume half the CPU and crash when opening the Microsoft Store, the GMA 900 is stranded on an even worse XPDM driver, I could go on.

The community has tried time and time again to "fix" them (Chell/Mobius, Sherry, PHDGD), but they're ultimately patching up a poor base with what's usually INF mods and some registry presets. The aging driver code remains.

I also maintain WinPOPBit, a project with the main focus of putting modern Windows on older hardware. Since these graphics chips were extremely common and the drivers were, equally, extremely outdated, something had to be done.
