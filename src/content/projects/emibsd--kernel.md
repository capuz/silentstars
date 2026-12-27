---
repo: "EmiBSD/Kernel"
name: "Kernel"
description: "An operating system in Rust, grown from the faithful port of the OpenBSD kernel"
readmeQualityOk: true
url: "https://github.com/EmiBSD/Kernel"
homepage: "https://www.emibsd.org"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 8
createdAt: "2026-10-08T00:18:57Z"
lastCommitAt: "2026-12-27T16:44:55Z"
lastReleaseAt: "2026-12-27T01:58:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 80
undervaluedScore: 57
maintainers: ["enavarre-cl"]
openGraphImageUrl: "https://opengraph.githubassets.com/71c44ab445e3379ed3c95b0c102adc74f7f2a331a84f4c9a95815135032e6881/EmiBSD/Kernel"
fundingLinks: ["GITHUB:https://github.com/EmiBSD"]
---

# EmiBSD

> **Not for production.** EmiBSD is an experiment. It runs only in QEMU, and its crypto,
> network and storage code is unaudited. Do not use it to protect real data or real networks.

## What is this

- An operating system in Rust derived from [LandingZone](https://github.com/EmiBSD/LandingZone)
  (LZ, formerly EmiBSD.LZ),
  the faithful file-by-file port of the OpenBSD kernel, synced to its commit `3c62ede68802`
  (forked at `lz-origin`, `f5985f1d055a`; [lz/PINNED.md](https://github.com/EmiBSD/Kernel/blob/HEAD/lz/PINNED.md)). LZ ports OpenBSD; this repository, Kernel, redesigns what LZ ported.
- OpenBSD's behaviour is the specification. The system-call ABI and everything userland sees
  never change: OpenBSD's own userland runs unmodified here, as on LZ, and `just diff-openbsd`
  checks the three against each other.
- The inside changes, subsystem by subsystem.
