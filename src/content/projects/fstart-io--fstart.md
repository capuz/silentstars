---
repo: "fstart-io/fstart"
name: "fstart"
description: "Fast minimal boot firmware written in rust"
readmeQualityOk: true
url: "https://github.com/fstart-io/fstart"
homepage: "https://fstart.io"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 28
forks: 1
openIssues: 13
closedIssues: 16
watchers: 1
contributors: 6
recentReleases: 10
createdAt: "2024-07-05T14:18:34Z"
lastCommitAt: "2026-12-29T11:15:54Z"
lastReleaseAt: "2026-12-12T18:56:02Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 64
maintainers: ["ArthurHeymans"]
openGraphImageUrl: "https://opengraph.githubassets.com/d76d8c79f229a8835f94578dda29fd1b05dabdbdf601bece9cddd01eed869446/fstart-io/fstart"
discussionCount: 6
---

# fstart

A firmware framework in Rust using Rust board crates with builder-pattern board
metadata, fixed handwritten stage flow, and step-based hardware initialization.

Supports RISC-V 64, AArch64, ARMv7 and x86. Boots Linux and UEFI.

**Experimental.** This is early-stage software. Internals, APIs, and the board
file format may change drastically without notice.

## Quick start

Install [Rust via rustup](https://rustup.rs/) and QEMU (on macOS, `brew install qemu`).
Run the commands from the repository root so rustup selects the pinned nightly.
The `halt` payload boots the firmware without kernel or firmware payload files.
Look for `ramstage: ready for payload`, then exit QEMU (`Ctrl-A`, then `X`).
