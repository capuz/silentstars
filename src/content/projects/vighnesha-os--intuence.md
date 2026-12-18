---
repo: "vighnesha-os/intuence"
name: "intuence"
description: "Intuence Operating System: original, open and written in Rust"
readmeQualityOk: true
url: "https://github.com/vighnesha-os/intuence"
homepage: "https://intuence.systems"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["framekernel", "operating-system", "uefi", "x86-64", "intuence-operating-system"]
stars: 6
forks: 0
openIssues: 156
closedIssues: 84
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-07T07:43:28Z"
lastCommitAt: "2026-12-18T22:21:54Z"
status: "thriving"
tags: ["solo_builder", "funded", "under_pressure"]
healthScore: 86
undervaluedScore: 47
maintainers: ["vighnesha-os"]
openGraphImageUrl: "https://opengraph.githubassets.com/69caee303e74ded74d738b2cfd6389aee6c8a7a20b3dff86f77b4425317e6cdd/vighnesha-os/intuence"
fundingLinks: ["GITHUB:https://github.com/vighnesha-os"]
discussionCount: 0
---

[Browse the public source and documentation index](https://vighnesha-os.github.io/intuence/).

> **A note on names.** The project had earlier working names. Some records keep them as history, and three image files in `assets/branding/` still carry them.

## What it is

Intuence Operating System is a new operating system for 64-bit x86 computers, written from scratch in Rust.

- **Its own kernel**, the Framekernel. A small privileged framework is the only code allowed to use `unsafe` Rust, and everything above it is safe Rust.
- **Its own drivers, file formats and native SDK.** Every program, the system's own included, reaches the operating system only through the SDK ([ADR-0011](https://github.com/vighnesha-os/intuence/blob/HEAD/docs/adr/ADR-0011-native-sdk.md)).
- **Two editions of one release:** Intuence Desktop and Intuence Server. Both share one kernel, one SDK and the same native desktop ([ADR-0014](https://github.com/vighnesha-os/intuence/blob/HEAD/docs/adr/ADR-0014-server-edition.md)).
- **Modern hardware only:** 64-bit x86 started by UEFI.
