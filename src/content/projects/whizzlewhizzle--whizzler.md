---
repo: "WhizzleWhizzle/whizzler"
name: "whizzler"
description: "The fastest Rust Compiler on Earth"
readmeQualityOk: true
url: "https://github.com/WhizzleWhizzle/whizzler"
homepage: "https://whizzle.io/whizzler"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["aarch64", "build-tool", "cargo", "codegen", "compiler", "rust", "rustc", "x86-64"]
stars: 148
forks: 13
openIssues: 0
closedIssues: 20
watchers: 0
contributors: 6
recentReleases: 6
createdAt: "2026-12-08T15:30:12Z"
lastCommitAt: "2026-12-29T10:26:40Z"
lastReleaseAt: "2026-12-26T07:36:17Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 100
undervaluedScore: 37
maintainers: ["yuthika-sagarage", "miyurusagarage", "scturtle"]
openGraphImageUrl: "https://opengraph.githubassets.com/7b5887fea99959737a949bcf242ec55e547e41ec29e04d46ec6f86a76e730bd3/WhizzleWhizzle/whizzler"
---

> **Note**
>
> **[We’re still in Beta]**
> **New in `v1.0.6` preview (`main`)** · [Full changelog and benchmarks](https://github.com/WhizzleWhizzle/whizzler/blob/HEAD/CHANGELOG.md) · [Download `v1.0.5`](https://github.com/WhizzleWhizzle/whizzler/releases/tag/v1.0.5)
>
> - **100% coverage of tracked `stdarch` names.** Whizzler recognizes [all 3,795 ARM64 and x86/x86-64 intrinsic names](https://github.com/WhizzleWhizzle/whizzler/blob/HEAD/CHANGELOG.md#stdarch-intrinsic-coverage) in its Rust 1.101.0 tests, including SVE, SVE2, AVX-VNNI, AVX-512, and AMX.
> - **3,606 ARM64 assembly gaps closed.** The [newly supported cases](https://github.com/WhizzleWhizzle/whizzler/blob/HEAD/CHANGELOG.md#arm64-assembly) span **425 mnemonics**, including NEON vector operations, atomics, FP16, and selected SVE and SME instructions.
> - **Faster binaries.** Compared with Cargo/LLVM builds on Apple M4 Pro, the BFS maze solver ran **1.83×** as fast and Levenshtein ran **2.83×** as fast with identical outputs.
