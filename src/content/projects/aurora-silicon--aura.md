---
repo: "aurora-silicon/aura"
name: "aura"
description: "Aurora's boot loader and experimentation playground, based on m1n1."
readmeQualityOk: true
url: "https://github.com/aurora-silicon/aura"
homepage: "https://aurorasilicon.org"
language: "C"
languages: ["C", "Python"]
languagePcts: [48, 46]
stars: 13
forks: 37
openIssues: 26
closedIssues: 10
watchers: 0
contributors: 117
recentReleases: 5
createdAt: "2026-10-13T08:24:56Z"
lastCommitAt: "2026-11-30T14:21:05Z"
lastReleaseAt: "2026-11-27T17:42:11Z"
status: "newborn"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 82
undervaluedScore: 63
maintainers: ["RyanTheTide", "scottjones", "LiamRay11"]
openGraphImageUrl: "https://opengraph.githubassets.com/4258297ca6423c2ffac4804fc9e654305aec949922079ed61f27777286327f24/aurora-silicon/aura"
---

# Aura

Aura is the Aurora Silicon bootloader for Apple Silicon Macs: Stage 1, the ESP
Stage 2 and the development proxy, for Aurora Silicon and Omarchy Mac.

## Build

Install an AArch64 GCC cross compiler, or LLVM with Clang and LLD, and Rust
with the `aarch64-unknown-none-softfloat` target.

```sh
git clone https://github.com/aurora-silicon/aura.git
cd aura
rustup target add aarch64-unknown-none-softfloat
make ARCH=aarch64-linux-gnu-
```

For Clang on an AArch64 Linux host:

```sh
make USE_CLANG=1 ARCH=aarch64-linux-gnu BUILDSTD=1
```

The outputs are `build/aura.bin` and `build/aura.macho`. Use `make V=1` for
verbose output.

That plain build is for development and RAM chainloading. The boot stages
need their own flags, and each overwrites `build/`:

| Image | Flags |
|---|---|
| Stage 1 | `RELEASE=1 CHAINLOADING=1` |
| ESP Stage 2 | `RELEASE=1 CHAINLOADING=1 ESP_STAGE2=1` |
