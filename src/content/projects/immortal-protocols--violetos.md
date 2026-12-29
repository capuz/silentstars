---
repo: "Immortal-Protocols/VioletOS"
name: "VioletOS"
description: "A mobile OS built from the kernel up"
readmeQualityOk: true
url: "https://github.com/Immortal-Protocols/VioletOS"
language: "Rust"
languages: ["Rust", "HTML"]
languagePcts: [40, 21]
stars: 421
forks: 52
openIssues: 30
closedIssues: 13
watchers: 2
contributors: 18
recentReleases: 0
createdAt: "2026-11-20T03:59:02Z"
lastCommitAt: "2026-12-29T08:03:40Z"
status: "newborn"
tags: []
healthScore: 81
undervaluedScore: 20
maintainers: ["wonderdawg", "nskpaun", "padresb"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e04b97ae8a5fcf6a2aa0eb514930620db63820824217c127772b6d196227fa7/Immortal-Protocols/VioletOS"
---

# VioletOS

VioletOS is a smartphone operating system built on the seL4 microkernel. VioletOS officially supports the Moto G Pure (XT2163DL) and Moto G Play 2024 (XT2413-2, RETUS). It also runs in QEMU on a Mac. All three run directly on seL4. Drivers and services are separate seL4 processes, mostly written in Rust. Apps come in two kinds:

- **System components** (the boot [launcher](https://github.com/Immortal-Protocols/VioletOS/blob/HEAD/apps/launcher/README.md)) are small `no_std` Rust programs that talk to **Runtime**, VioletOS's own app interface.
- **Open apps** are ordinary Linux ARM programs (Rust `std`, C, Go, or a `#!/bin/python3` script) dropped into `/apps`.
