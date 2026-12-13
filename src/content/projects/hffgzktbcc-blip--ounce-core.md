---
repo: "hffgzktbcc-blip/ounce-core"
name: "ounce-core"
description: "Run 64-bit ARM Linux programs on your laptop - then check the answer. Three engines execute the same program, and the result is compared against a named outside reference - real ARM silicon first, QEMU second. Written in safe Rust, one download, no Docker or VM. Not a QEMU replacement."
readmeQualityOk: true
url: "https://github.com/hffgzktbcc-blip/ounce-core"
homepage: "https://hffgzktbcc-blip.github.io/ounce-core/"
language: "Rust"
languages: ["Rust"]
languagePcts: [77]
topics: ["aarch64", "arm64", "differential-testing", "jit", "neon", "rust", "verification", "fuzzing", "testing", "elf"]
stars: 204
forks: 31
openIssues: 250
closedIssues: 129
watchers: 2
contributors: 17
recentReleases: 10
createdAt: "2026-10-24T19:32:45Z"
lastCommitAt: "2026-12-13T18:19:24Z"
lastReleaseAt: "2026-11-12T19:23:28Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "release_machine"]
healthScore: 87
undervaluedScore: 30
maintainers: ["hffgzktbcc-blip", "flaviomartil", "Yurii201811"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1432527622/5345cb5e-69b1-4ec4-b6b9-6a796731a879"
discussionCount: 12
---

# Ounce-Core

**Run 64-bit ARM Linux programs on your laptop - then check the answer.**
Three engines execute the same program, and the result is compared against a named outside reference - real ARM silicon first, QEMU second. Written in safe Rust, one download, no Docker or VM. Not a QEMU replacement.

**[Try it in your browser](https://hffgzktbcc-blip.github.io/ounce-core/playground/)** · **[Latest release](https://github.com/hffgzktbcc-blip/ounce-core/releases/latest)** · **[Website](https://hffgzktbcc-blip.github.io/ounce-core/)**

## Why it is different

Ounce-Core is not a faster QEMU. It is a *correctness* emulator: you run an ARM64 Linux program, and you can check the answer across all emulated engines and real silicon hardware targets.
