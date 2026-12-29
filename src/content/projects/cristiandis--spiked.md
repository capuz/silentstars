---
repo: "Cristiandis/spiked"
name: "spiked"
description: "Roblox port for the nintendo switch, based on mocktail"
readmeQualityOk: true
url: "https://github.com/Cristiandis/spiked"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["game", "port", "roblox", "rust", "switch", "switch-homebrew"]
stars: 12
forks: 0
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2026-12-28T12:15:23Z"
lastCommitAt: "2026-12-29T15:46:55Z"
lastReleaseAt: "2026-12-29T10:45:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 22
maintainers: ["Cristiandis"]
openGraphImageUrl: "https://opengraph.githubassets.com/6c3e7cf883a6597d251ff130e8069686ccdf71d0b3fa9c390c33832a2dd1ead6/Cristiandis/spiked"
---

# spiked

Runs the Android Roblox client (arm64) on a Switch with Atmosphère. Written in
Rust. It borrows the approach from
[Mocktail](https://github.com/komaruworld/mocktail), which does the same thing
on Linux.

It maps and patches `libroblox.so`, runs its constructors and `JNI_OnLoad`, and
implements the system calls, file system, network, graphics and JNI glue the
client needs. Anything not implemented yet is stubbed and logs its name.

The built NRO can be shared. Roblox's own files are not part of this project.

## What you need

- A Switch with Atmosphère.
- devkitPro with `cargo-nx` installed.
- A Vulkan SDK at `~/mesa-switch/switch/stage-vk`. Stock NVK reports no ETC2
  support. Apply `patches/mesa-switch-etc2.patch` to mesa-switch and rebuild
  it before building this project.

## Install

### Automatic install

Put `spiked.nro` in `sdmc:/switch/spiked/` and start it. It downloads the
Roblox build named in the signed `lock/compat-1.json`, checks it and unpacks
it. When the lock changes, the next start replaces everything in that folder
except `auth-cookie.txt` and `.nro` files.

### Building

Building needs the signing public key in `lock/public.key` (32 raw bytes).
