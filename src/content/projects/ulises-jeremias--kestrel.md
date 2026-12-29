---
repo: "ulises-jeremias/kestrel"
name: "kestrel"
description: "High-performance native TypeScript 7.x compiler, type checker, and LSP written in pure V"
readmeQualityOk: true
url: "https://github.com/ulises-jeremias/kestrel"
homepage: "https://ulises-jeremias.github.io/kestrel/"
language: "V"
languages: ["V"]
languagePcts: [88]
topics: ["compiler", "language-server", "lsp", "performance", "static-analysis", "type-checker", "typescript", "vlang"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-12-22T20:29:06Z"
lastCommitAt: "2026-12-29T05:32:13Z"
lastReleaseAt: "2026-12-29T01:44:21Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 63
maintainers: ["ulises-jeremias"]
openGraphImageUrl: "https://opengraph.githubassets.com/2b0d744ab04bffb6f97fd7d55fa758ab5d941681c147d2b9865d57267039bf5e/ulises-jeremias/kestrel"
---

Kestrel compiles to a single native binary in V (`V 0.5.3 f6e6698+`) with no Node.js runtime, no Go runtime, and no delegation to `tsc` or external compiler cores.

## Architecture and pipeline

Kestrel implements the full compilation pipeline inside `src/` using 32-bit handle indexing, unmanaged C-heap slab and bump allocators (`NodeSlabPool`, `BumpArena`), open-addressed flat maps (`FlatMapU32`, `UnmanagedMapU32`), sharded atomic tables (`SharedMap64`), and 64-bit SWAR scanning for whitespace, strings, and line maps.
