---
repo: "sini/gen-scope"
name: "gen-scope"
description: "Demand-driven attribute grammar evaluator over algebraic scope graphs"
readmeQualityOk: true
url: "https://github.com/sini/gen-scope"
language: "Nix"
languages: ["Nix"]
languagePcts: [96]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-21T03:33:54Z"
lastCommitAt: "2026-12-05T11:53:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 57
maintainers: ["sini"]
openGraphImageUrl: "https://opengraph.githubassets.com/70448c8a9f457028d2aa96e33d01883383c4fd470d0c035f2172e18f63dc69c1/sini/gen-scope"
fundingLinks: ["GITHUB:https://github.com/sini"]
---

# gen-scope

Demand-driven Higher-Order Attribute Grammar evaluator over algebraic scope graphs, implemented as a pure Nix library.

gen-scope is a **hybrid HOAG/RAG** evaluator: Higher-Order Attribute Grammars (Vogt et al., 1989) for dynamic node synthesis, Reference Attribute Grammars (Hedin, 2000) for cross-node references via import edges. It leverages Nix's native lazy evaluation for attribute computation, memoization, and cycle detection — we do not build an AG evaluator, Nix **is** the evaluator.

gen-scope is generic. It has no knowledge of NixOS, aspects, policies, or system configuration. It provides evaluation machinery; consumers define what to compute.

**gen-scope is scope-engine** — owner testimony, 2026-08-18, verbatim. `github:sini/scope-engine` and `github:sini/gen-scope` name the same repository; there is no divergent second implementation.
