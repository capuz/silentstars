---
repo: "mbrock/filnix"
name: "filnix"
description: "Fil-C as a Nix C/C++ toolchain and cross platform"
readmeQualityOk: true
url: "https://github.com/mbrock/filnix"
homepage: "https://filnix.org"
language: "Rocq Prover"
languages: ["Rocq Prover"]
languagePcts: [77]
stars: 166
forks: 11
openIssues: 1
closedIssues: 1
watchers: 3
contributors: 4
recentReleases: 7
createdAt: "2025-10-22T11:45:21Z"
lastCommitAt: "2026-12-29T07:58:08Z"
lastReleaseAt: "2026-11-06T12:16:52Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 82
undervaluedScore: 45
maintainers: ["mbrock", "ampagent"]
openGraphImageUrl: "https://opengraph.githubassets.com/2dcd0b1f4adaa6ce898d429217650fd21489e2b53ee207fc1cc45e98e2dbe036/mbrock/filnix"
---

# filnix — Fil-C as a Nix toolchain

[Fil-C](https://github.com/pizlonator/fil-c) is Filip Pizlo's memory-safe implementation of C and C++. Every
pointer carries an invisible capability, every access is bounds-checked, and a
concurrent garbage collector turns use-after-free into a clean trap. Ordinary
C code compiles unchanged, or nearly so, and there is no `unsafe` escape hatch.

This flake builds the Fil-C toolchain with Nix and plugs it into nixpkgs as a
cross-compilation target. You get `pkgsFilc`: a package set in which
everything, including libc, is compiled with Fil-C.

We also develop [nanofil](https://github.com/mbrock/filnix/blob/HEAD/nanofil/), a C compiler written in Gallina,
Rocq's programming language. It emits x86-64 code for the Fil-C runtime.
You can [compile a loop in your browser](https://filnix.org/nanofil/play/#sum)
or [build the native compiler](https://github.com/mbrock/filnix/blob/HEAD/nanofil/docs/gallina-backend.md).
