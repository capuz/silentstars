---
repo: "tacitresearch/lanes"
name: "lanes"
description: "Lean on Lanes: Verifiable web services and full-stack applications in Lean 4"
readmeQualityOk: true
url: "https://github.com/tacitresearch/lanes"
language: "Lean"
languages: ["Lean"]
languagePcts: [92]
stars: 52
forks: 5
openIssues: 18
closedIssues: 584
watchers: 2
contributors: 3
recentReleases: 6
createdAt: "2026-11-26T06:24:08Z"
lastCommitAt: "2026-12-17T05:21:35Z"
lastReleaseAt: "2026-12-16T21:06:02Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 42
maintainers: ["nathanrs"]
openGraphImageUrl: "https://opengraph.githubassets.com/b841648619885a97035dbbceaeb5c867580ef21ad5f3a3f0cdc86f92c631e29a/tacitresearch/lanes"
---

Lean on Lanes is a web framework, typed database layer, and runtime for [Lean 4](https://lean-lang.org/)
with a functional core and an imperative shell — built for an era where coding agents write
software faster than people can review it, with performance comparable to Go.

Routes, database reads (`QueryM`), `SERIALIZABLE` transactions (`TxnM`), HTML views, and background
workers are pure values with zero IO. Because pure logic decides and a thin runtime shell performs
IO, the **same code you ship** runs through unit tests, property-based tests with fault injection,
an exhaustive model checker, and Lean 4 kernel proofs.

> **Note**
>
> **Status (`v0.2.0` — early, experimental):** Expect rough edges, breaking API changes before
> `1.0`, and bugs (especially in the unproved runtime and adapter layers). Every verified claim,
> known limit, and unproved file is listed in `TRUST.md`. Lanes targets Linux and macOS (on
> Windows, run Lanes inside WSL2).

---

## Quick start

Requires [elan](https://github.com/leanprover/elan), git, and a C compiler (`build-essential` or
`xcode-select --install`).
