---
repo: "oameye/GraphCombinations.jl"
name: "GraphCombinations.jl"
description: "Generate all combinations of graphs and their symmetry factor"
readmeQualityOk: true
url: "https://github.com/oameye/GraphCombinations.jl"
homepage: "https://oameye.github.io/GraphCombinations.jl/"
language: "Julia"
languages: ["Julia"]
languagePcts: [86]
topics: ["combinatorics", "feynman-diagrams", "field-theory", "graphs", "connected-graphs"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 55
watchers: 1
contributors: 1
recentReleases: 5
createdAt: "2025-04-30T17:35:13Z"
lastCommitAt: "2026-12-29T11:26:38Z"
lastReleaseAt: "2026-12-26T18:41:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 89
maintainers: ["oameye"]
openGraphImageUrl: "https://opengraph.githubassets.com/d45ff0e2e395160ad12e1a7c29f70cb4b5cb2744f8113d0271c8a44ab0306981/oameye/GraphCombinations.jl"
---

# GraphCombinations.jl

**GraphCombinations.jl** is a pure-Julia, zero-dependency package for exact graph canonicalization, automorphism groups, certified permutation BSGS and signed double-coset canonicalization, VF2-superset subgraph matching, and isomorphism-free multigraph generation.

It supports vertex-colored, edge-colored, directed, and undirected multigraphs with self-loops, allocates **0 B** after warmup on workspace-reusing `!` verbs, compiles cleanly under Julia's `--trim=safe`, and outperforms native `-O3` C/C++ builds of `nauty`, `Traces`, `bliss`, and `dejavu` across core and frontier benchmark suites (see the [solver comparison](https://oameye.github.io/GraphCombinations.jl/stable/comparison/)).

## Installation

Requires Julia `>= 1.12`. GraphCombinations.jl has zero hard dependencies; optional integrations load automatically as package extensions.

```julia-repl
pkg> add GraphCombinations
```
