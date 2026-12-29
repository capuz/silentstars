---
repo: "blockgameentity/Bloody"
name: "Bloody"
description: "An experimental compatibility layer for running Xbox Series X|S games as native x86-64 code across platforms."
readmeQualityOk: true
url: "https://github.com/blockgameentity/Bloody"
language: "Rust"
languages: ["Rust"]
languagePcts: [80]
stars: 9
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 199
recentReleases: 0
createdAt: "2026-11-28T11:46:54Z"
lastCommitAt: "2026-12-29T17:01:57Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 54
maintainers: ["blockgameentity"]
openGraphImageUrl: "https://opengraph.githubassets.com/072cdc4201722dc0c9e92019e0f424236229eaf0c99491f81e4327df82dd7a6d/blockgameentity/Bloody"
---

# Bloody

> Mirror: http://ndsobjvy3nbvs6i7qsjgk44p2badh6mqwbuao47viqwbdhbz2ma2hiid.onion

**Bloody** is a native x86-64 Xbox Series X|S (Scarlett) compatibility layer for Linux, translating console graphics directly to **Vulkan 1.4** and accelerating hot CPU, memory, shader, texture, and audio kernels with an **in-tree patched Blood v0.0.25 compiler fork** (`blood/fork/`).

There is no CPU emulator and no virtual machine. The title's x86-64 machine code runs natively on the host CPU; console D3D12.X, GDK/XDK, Win32, DirectStorage, and audio imports land in a Rust HLE layer (`victory-hle`); RDNA2/GFX10 shaders translate directly to SPIR-V (`victory-spirv-emit`); Vulkan 1.4 draws them (`victory-gpu`, `victory-vulkan`); and 25+ proven AVX2/F16C **Blood** kernels (`blood/kernels/`, `victory-blood`) handle descriptor scanning, memory tracking, SPIR-V parsing/DCE, texture detiling/BCn/BCPack, XMA2 audio, and hashing.
