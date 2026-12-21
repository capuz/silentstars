---
repo: "ikari-pl/konCePCja"
name: "konCePCja"
description: "Amstrad CPC / CPC+ emulator — clean-room, sub-cycle pin-level hardware simulation with a full-featured debugger, IPC automation and flux-level disk support"
readmeQualityOk: true
url: "https://github.com/ikari-pl/konCePCja"
homepage: "https://ikari-pl.github.io/konCePCja/"
language: "C++"
languages: ["C++"]
languagePcts: [83]
topics: ["amstrad-cpc", "cpc6128", "debugger", "emulator", "gx4000", "imgui", "retrocomputing", "z80"]
stars: 14
forks: 2
openIssues: 4
closedIssues: 14
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2026-07-16T13:53:50Z"
lastCommitAt: "2026-12-21T11:03:19Z"
lastReleaseAt: "2026-09-01T05:06:12Z"
status: "thriving"
tags: []
healthScore: 93
undervaluedScore: 49
maintainers: ["ikari-pl", "asic79", "lmkz"]
openGraphImageUrl: "https://opengraph.githubassets.com/d567a6c747f52bebf5df591f7f070e719bb988a50c3e6e778b6fb1fafac846e6/ikari-pl/konCePCja"
---

# konCePCja — Amstrad CPC Emulator

&copy; 2026 Cezar “ikari” Pokorski

https://github.com/ikari-pl/konCePCja

  

## What is it?

konCePCja runs Amstrad CPC software on Linux, macOS and Windows. The CPC was
an 8-bit home computer sold from 1984; konCePCja imitates the CPC464, CPC664,
CPC6128 and the 6128 Plus, and plays the Plus Range cartridges, the GX4000
console’s games included.

It is for two kinds of people:

  * **If you want to play or revisit old software**, load a disc, tape or
    cartridge image and it runs unmodified, copy-protected originals included.
  * **If you write software for the CPC**, it comes with a full debugger, an
    assembler, disc tools, and a remote-control interface so your build
    scripts and tests can drive the machine without anyone at the keyboard.

Under both sits the same engine. The chips of a CPC are each simulated as a
separate part, wired to the others the way they are on the real board, and
stepped in units smaller than a microsecond. That is slower to write than the
usual shortcuts, but it means software that depends on exact timing (demos,
copy protection, raster tricks) behaves as it does on a real machine.
