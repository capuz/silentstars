---
repo: "zocram4cc/victory-linux-perf"
name: "victory-linux-perf"
description: "Private perf work on a klbf-lab/VIctory derivative for Linux/Proton (no game files)"
readmeQualityOk: true
url: "https://github.com/zocram4cc/victory-linux-perf"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 161
recentReleases: 0
createdAt: "2026-11-25T17:59:16Z"
lastCommitAt: "2026-11-30T15:19:16Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 37
maintainers: ["PedroRBC", "zocram4cc", "lobomfz"]
openGraphImageUrl: "https://opengraph.githubassets.com/0f1d702b4569c4a235540772ea619f8203753aa9f8b4a76fc6cb6118148d5521/zocram4cc/victory-linux-perf"
---

# VIctory — Linux (AMD, Proton)

A Linux build of [VIctory](https://github.com/Marvisak/VIctory) for running your own dump of an Xbox Series title under **Proton** on an **AMD** card. The title's memory is shared with the GPU instead of copied to it every frame: a patched Mesa RADV maps the same physical pages at the title's addresses and in the card's address space ([docs/unified-memory.md](https://github.com/zocram4cc/victory-linux-perf/blob/HEAD/docs/unified-memory.md)).

**No game files, compiled binaries, saves or proprietary DLLs are included.** Bring your own dump.

## Quick start

Full steps for Debian/Ubuntu, Fedora and Arch: [docs/INSTALL-linux.md](https://github.com/zocram4cc/victory-linux-perf/blob/HEAD/docs/INSTALL-linux.md).
