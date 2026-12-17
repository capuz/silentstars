---
repo: "vjeux/slean"
name: "slean"
description: "A fast, drop-in Lean 4 compiler and toolchain in Rust"
readmeQualityOk: true
url: "https://github.com/vjeux/slean"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["compiler", "formal-verification", "lean4", "rust", "theorem-proving"]
stars: 63
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-12-08T06:51:51Z"
lastCommitAt: "2026-12-17T10:16:10Z"
lastReleaseAt: "2026-12-15T12:20:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 35
maintainers: ["vjeux"]
openGraphImageUrl: "https://opengraph.githubassets.com/482ad7df1235333fa341304deb22463d408417531c44495b167133602ef96157/vjeux/slean"
---

# slean

A Rust implementation of the [Lean 4](https://github.com/leanprover/lean4) compiler and toolchain (`lean`, `lake`, `leanc`, `leanchecker`, `leanexport`, `leanir`, `repl`), built as a drop-in replacement for Lean `v4.36.0`.

Every compiler subsystem — parser, environment, elaborator, type-class search, `simp`, `grind`, `bv_decide`, LCNF/IR compiler, bytecode interpreter, Cranelift JIT/AOT, Lake, language server, REPL, and kernel — is implemented in Rust inside a single multi-call binary.

## Install

Pre-built Linux (`x86_64`, PGO) and macOS Apple Silicon (`darwin_aarch64`, LTO) toolchains are published on [GitHub Releases](https://github.com/vjeux/slean/releases). Every release tag names its exact Lean version (`v<lean>-slean.<major>.<minor>.<patch>`).

### With `elan` (recommended)

```bash
elan toolchain install vjeux/slean:v4.36.0-slean.1.5.0
```

### Standalone bootstrapper (without `elan`)

Download `slean-install-linux` or `slean-install-darwin_aarch64` (~1.2 MB) from the [v4.36.0-slean.1.5.0 release](https://github.com/vjeux/slean/releases/tag/v4.36.0-slean.1.5.0) and run:

```bash
./slean-install-linux --tag v4.36.0-slean.1.5.0
```
