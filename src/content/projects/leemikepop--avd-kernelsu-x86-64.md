---
repo: "leemikepop/avd-kernelsu-x86_64"
name: "avd-kernelsu-x86_64"
description: "KernelSU LKM for Android Studio AVDs (x86_64)"
readmeQualityOk: true
url: "https://github.com/leemikepop/avd-kernelsu-x86_64"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [71, 29]
topics: ["avd", "kernelsu", "gki", "kernelsu-next", "lkm", "susfs"]
stars: 5
forks: 26
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-07-04T11:39:08Z"
lastCommitAt: "2026-12-01T09:05:24Z"
lastReleaseAt: "2026-11-03T14:55:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 68
undervaluedScore: 53
maintainers: ["leemikepop"]
openGraphImageUrl: "https://opengraph.githubassets.com/5d8fc0ad94692c546f217d6ecdf83a22680b487a18539fad0f0a3c0f6153d074/leemikepop/avd-kernelsu-x86_64"
---

# KernelSU LKM for Android Studio AVDs (x86_64)

Root a **stock** Android Studio emulator image with [KernelSU](https://github.com/tiann/KernelSU) or
[KernelSU-Next](https://github.com/KernelSU-Next/KernelSU-Next) in LKM mode. The kernel is never replaced:
only the system image's `ramdisk.img` is patched to load `kernelsu.ko` at boot.

> Looking for the old approach that rebuilds the whole GKI kernel (`bzImage`), or for arm64 hosts?
> It lives on the [`legacy-gki-build`](https://github.com/leemikepop/avd-kernelsu-x86_64/blob/HEAD/../../tree/legacy-gki-build) branch.

## Why per-AVD modules

x86_64 GKI kernels have no KMI stability guarantee, and the LKMs attached to upstream releases are built
from the latest DDK source. On some AVD kernels they fail to load (A14) or trip kCFI and panic (A15).
This repository builds `kernelsu.ko` for each AVD kernel against the **exact** `kernel/common` revision
named in that kernel's Android CI build manifest, with the kernel's own config (read from `kernel-ranchu`,
`CONFIG_IKCONFIG=y`) and the matching DDK clang.
