---
repo: "rxrbln/rivr"
name: "rivr"
description: "A new programming language"
readmeQualityOk: true
url: "https://github.com/rxrbln/rivr"
language: "C++"
languages: ["C++"]
languagePcts: [87]
stars: 49
forks: 8
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 5
recentReleases: 0
createdAt: "2025-05-27T07:59:55Z"
lastCommitAt: "2026-12-15T23:19:53Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 49
maintainers: ["rxrbln", "snuffy22"]
openGraphImageUrl: "https://opengraph.githubassets.com/504cf3e1719793c8fee14de19ea33784a9caeb55eda29d439f5a75dc5f8c4de9/rxrbln/rivr"
---

# rivr

A minimal native compiler, SSA optimizing code generator, and lightweight C++/Rust-like systems programming language.

Copyright (C) 2026 René Rebe <rene@exactco.de>  
Licensed under the GNU General Public License, version 2 ([COPYING](https://github.com/rxrbln/rivr/blob/HEAD/COPYING)).

## Goal

- **90%+ of gcc/clang performance at <5% of their size** (size budget: ~5 MB for the whole toolchain; current stripped `-O2` binary with all targets built in is ~2.4 MB, or ~1.8 MB for a single backend via `BACKENDS=`, ~130 KLOC of dependency-free C++17).
- **Self-contained native codegen**: own encoders, linker, ELF, Mach-O 64-bit & PE writers (with ad-hoc SHA-256 code signing for macOS), DWARF debug info, and in-process JIT — no external assembler, linker, or LLVM dependency.
- **Broad CISC, RISC & SIMD coverage**: 15 backend families covering 33 targets (Linux, macOS, Windows, and `krnl` microkernel), from x86-64 AVX-512 and AArch64 SVE2 down to 32-bit classic RISC/CISC, DSPs (Blackfin), and 8-bit AVR.
