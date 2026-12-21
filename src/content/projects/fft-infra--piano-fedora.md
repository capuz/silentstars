---
repo: "FFT-infra/piano-fedora"
name: "piano-fedora"
description: "Fedora 45 on Xiaomi Pad 8 Pro (piano, Snapdragon 8 Elite / SM8750): SunUEFI boot, F2FS root, HyperOS dual-boot, checksum-gated install"
originalDescription: "Fedora 45 on Xiaomi Pad 8 Pro (piano, Snapdragon 8 Elite / SM8750): SunUEFI boot, F2FS root, HyperOS dual-boot, checksum-gated install"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/FFT-infra/piano-fedora"
language: "Python"
languages: ["Python"]
languagePcts: [89]
topics: ["arm64", "dual-boot", "edk2", "f2fs", "fedora", "linux-kernel", "sm8750", "snapdragon-8-elite", "tablet", "uefi"]
stars: 6
forks: 1
openIssues: 3
closedIssues: 11
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-10-09T14:35:32Z"
lastCommitAt: "2026-12-21T11:03:00Z"
lastReleaseAt: "2026-11-18T18:15:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 61
maintainers: ["phxinyang", "FFT-infra"]
openGraphImageUrl: "https://opengraph.githubassets.com/1e208b0097fe193152fc0545fa127ff2b6551e430d25499614057b7764cd4841/FFT-infra/piano-fedora"
---

> **Experimental project.** Intended for driver adaptation and hardware debugging. Not a stable daily-use system.
> Flashing unlocks the bootloader, rewrites the GPT, and replaces the active-slot `boot` and Linux partitions. Back up the entire disk and personal data first. This project is provided as-is under the [MIT License](https://github.com/FFT-infra/piano-fedora/blob/HEAD/LICENSE).

# Fedora 45 for Xiaomi Pad 8 Pro (piano)

[English](https://github.com/FFT-infra/piano-fedora/blob/HEAD/README.en.md) | Simplified Chinese

Runs native Fedora 45 (F2FS root partition, Linux 7.3 mainline-adapted kernel) on the Xiaomi Pad 8 Pro (`piano`, Snapdragon 8 Elite SM8750), dual-booting alongside native HyperOS via [SunUEFI](https://github.com/slwyts/Project-SunUEFI). Both systems can be switched between offline.
