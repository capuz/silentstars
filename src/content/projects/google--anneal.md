---
repo: "google/anneal"
name: "anneal"
description: "Formal verification for Rust programs in Lean 4"
readmeQualityOk: true
url: "https://github.com/google/anneal"
homepage: "https://anneal.rs"
language: "Lean"
languages: ["Lean", "Rust"]
languagePcts: [45, 42]
stars: 11
forks: 3
openIssues: 94
closedIssues: 2
watchers: 0
contributors: 5
recentReleases: 4
createdAt: "2026-11-24T18:24:40Z"
lastCommitAt: "2026-12-04T18:08:12Z"
lastReleaseAt: "2026-12-04T05:31:29Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 69
undervaluedScore: 50
maintainers: ["joshlf", "mdittmer"]
openGraphImageUrl: "https://opengraph.githubassets.com/acbe3c605e6c68208afce165879fb1630855248d4e51f64901c88a8232405d63/google/anneal"
---

**Anneal** is an experimental formal verifier for Rust. Where `rustc` proves
that safe Rust is memory safe, Anneal aims to let you prove that `unsafe` Rust
is free of undefined behavior and obeys explicit contracts.

> **Warning**
>
> **Alpha software:** Anneal is under active development and has not yet
> undergone an independent security audit. Today's default profile verifies a
> pointer-free scalar subset of Rust on x86-64 Linux; an experimental second
> profile adds borrowed slices and raw pointers without a pointer aliasing
> model. Automated reporting of the complete human review surface is still in
> progress. Do not rely on alpha runs as a production soundness guarantee, and
> expect breaking changes. See the [alpha guide][alpha-guide] and
> [threat model][threat-model].

## Why safe Rust is not enough for `unsafe` code

Rust promises that all safe Rust code is memory safe. It does this by encoding
the requirements for memory safety in the type system, ensuring that if a
program type checks, then it is memory safe.[^1] The same is not true of unsafe
Rust code.

[^1]: Barring compiler and platform bugs, which do exist.
