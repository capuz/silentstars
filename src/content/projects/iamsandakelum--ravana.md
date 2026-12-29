---
repo: "iamsandakelum/ravana"
name: "ravana"
description: "While others built bridges, Ravana flew. Run the game natively on a Windows/Linux with ZERO visual sacrifices and on real 30+ fps by doing processing/translating efficiently."
readmeQualityOk: true
url: "https://github.com/iamsandakelum/ravana"
homepage: "https://fluxer.gg/6c4Mc5Ii"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["compatibility-layer", "direct3d12", "directstorage", "dxil", "gpu", "hle", "rdna2", "rust", "shader-compiler", "windows"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-29T06:08:21Z"
lastCommitAt: "2026-12-29T08:04:16Z"
lastReleaseAt: "2026-12-12T08:44:25Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 80
undervaluedScore: 60
maintainers: ["iamsandakelum"]
openGraphImageUrl: "https://opengraph.githubassets.com/7747731507d9e2305bfd1ca35b01814a2827e192f53cd4634d9aaef47b260d05/iamsandakelum/ravana"
fundingLinks: ["GITHUB:https://github.com/iamsandakelum"]
discussionCount: 0
---

> **Important**
>
> **The goal:** 30+ real, native frames per second on GPUs with 8 GB of VRAM, with no frame generation doing the heavy lifting. Every frame you see should be one the game actually rendered. Alongside that, Ravana aims for far leaner use of VRAM and RAM, so an 8 GB laptop GPU still has room to breathe, and it keeps improving from there. Ravana is the work of one person, built over many sleepless nights.
>
> **The console's picture by default.** Ravana gets its frame rate from doing the work efficiently, not from lower quality. If you prefer frames over texture detail, set `textures` to `larp mode` in the launch screen: it lowers textures by your GPU's memory, as other builds do.
>
> **Always build from a release's source code, from [Releases](https://github.com/iamsandakelum/ravana/releases).** Releases are versions that have been checked end to end. They carry the source code only, so you build `ravana.exe` yourself; [Building](#building) says how. The main branch is my workbench: experiments land there every day, some of them half-finished. I break things there on purpose, so they don't break on your PC. Better be safe.
