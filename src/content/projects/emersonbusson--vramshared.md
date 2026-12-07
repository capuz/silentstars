---
repo: "emersonbusson/vramshared"
name: "vramshared"
description: "Hardware-accelerated three-tier memory cascade (ZRAM -> GPU VRAM cache -> SSD origin) and experimental Linux kernel block driver"
readmeQualityOk: true
url: "https://github.com/emersonbusson/vramshared"
homepage: "https://github.com/emersonbusson/vramshared"
language: "Rust"
languages: ["Rust"]
languagePcts: [75]
topics: ["cuda", "gpu", "kernel", "linux", "rust", "swap", "vram", "vulkan", "wsl2", "zram"]
stars: 7
forks: 0
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-25T00:44:39Z"
lastCommitAt: "2026-12-07T14:00:33Z"
lastReleaseAt: "2026-11-25T00:46:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 60
maintainers: ["emersonbusson", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/82b637120d4eb2495aa0deb74711a4527c9df5fc72d7100614c2a7c0d5be8ca5/emersonbusson/vramshared"
---

# vRamShared

vRamShared (CLI/daemon: `ramshared` / `ramsharedd`) is a hardware-accelerated
three-tier memory cascade and experimental Linux kernel block driver stack for
Linux and WSL2. It places idle GPU VRAM (with GPU-side CUDA/PTX LZ4
compression) as a volatile, bounded, write-through read cache between
compressed RAM (`zram`) and an authoritative SSD origin.

## Live Demo (`ramshared top` & `ramshared menu`)

https://github.com/user-attachments/assets/c3cab228-a013-40be-b0f2-78dc820f84ee
