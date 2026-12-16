---
repo: "chasenorman/Canonical"
name: "Canonical"
description: "Canonical is a performant sound and complete type inhabitation solver for dependent type theory."
readmeQualityOk: true
url: "https://github.com/chasenorman/Canonical"
homepage: "https://chasenorman.com"
language: "Lean"
languages: ["Lean", "Rust"]
languagePcts: [62, 34]
topics: ["automated-reasoning", "dependent-types", "formal-methods", "lean4", "program-synthesis", "theorem-prover", "theorem-proving"]
stars: 113
forks: 15
openIssues: 3
closedIssues: 3
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2025-04-14T15:08:45Z"
lastCommitAt: "2026-12-16T01:00:11Z"
lastReleaseAt: "2026-03-25T19:39:04Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 78
undervaluedScore: 27
maintainers: ["chasenorman"]
openGraphImageUrl: "https://opengraph.githubassets.com/a35f3f29263d07502fef6f81ab0acfca303f95cc892c843bcd4bcbf585a41653/chasenorman/Canonical"
---

# Canonical

[Canonical](https://chasenorman.com) exhaustively searches for terms in dependent type theory. 

https://github.com/user-attachments/assets/ec13ad85-7d09-4a32-9c73-3b5b501722a4

This respository contains the Rust source code for Canonical. A pre-built version of Canonical is packaged with the [`canonical` Lean tactic](https://github.com/chasenorman/CanonicalLean)

## Project Structure

- `canonical-compat` — The compatiblity layer for Canonical, defining the intermediate representation (IR) of the input format.
- `canonical-core`
    - `core.rs` — The type theory of Canonical, with terms, types, metavariables, and explicit substitutions.
    - `prover.rs` — Parallelized iterative-deepening DFS.
    - `stats.rs` — Search statistics, used for heuristics.
    - `independence.rs` — Tracks dependencies between metavariables, to split a problem into independent components.
    - `ai.rs` — Transformer model for search heuristics.
- `canonical-lean` — Bindings for interfacing with the Lean FFI.
