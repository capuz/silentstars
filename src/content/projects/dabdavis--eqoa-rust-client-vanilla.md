---
repo: "DabDavis/eqoa-rust-client-vanilla"
name: "eqoa-rust-client-vanilla"
description: "EverQuest Online Adventures: Frontiers client in Rust, ported from the matching decomp, without mods. No game data included."
readmeQualityOk: true
url: "https://github.com/DabDavis/eqoa-rust-client-vanilla"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
stars: 12
forks: 9
openIssues: 2
closedIssues: 2
watchers: 0
contributors: 9
recentReleases: 1
createdAt: "2026-10-22T04:21:05Z"
lastCommitAt: "2026-12-29T13:31:37Z"
lastReleaseAt: "2026-10-22T04:26:39Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 89
undervaluedScore: 55
maintainers: ["DabDavis", "jibritolol"]
openGraphImageUrl: "https://opengraph.githubassets.com/2feeef5bfea5007b1a402810e9503ce30799f03fcefd3f33e4602d99eeb58c35/DabDavis/eqoa-rust-client-vanilla"
---

# eqoa-rust-client-vanilla: an EQOA client in Rust, without mods

A native client for *EverQuest Online Adventures: Frontiers* that owns its own data
structures, rather than running a PS2 inside a program the way
a native build of the decomp does. The goal is every platform,
phones included (wgpu: Vulkan, Metal, DX12, WebGPU), 64-bit, with the feel of the
original matched exactly.

**No game data is in this repository**, and none is downloaded: you need your own
Frontiers disc image (natively the client asks for it the first time and keeps its
place, `discs.rs`; in a checkout `run/eqoa.iso`, or `$EQOA_ISO`). What the client reads out of
the game's code modules, CLIENT (the start menu, `gWorldInfo`, the race cameras) and
SUPPORT (the HUD's atlas, the UI sounds' volumes), it reads at run time, the way
the decomp's native build's gendata does. The disc holds those modules only DNAS-encrypted, so crate
`dnas` unpacks them off it with the disc's own DNAS library, on threads of their own
while the session starts, and keeps them for the next run (`eqoa-rs/dnas` in the
platform's cache directory, or `$EQOA_CACHE`; in a page, the origin's storage).
