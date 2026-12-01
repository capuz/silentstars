---
repo: "aeyakovenko/3sat"
name: "3sat"
description: "Research goal: exclude worst-case deterministic O(n) time for explicit SAT on a logarithmic-word RAM with unrestricted workspace, where n is encoded input length. Stronger targets are O(n²) and O(n³)."
readmeQualityOk: true
url: "https://github.com/aeyakovenko/3sat"
language: "Lean"
languages: ["Lean", "Python"]
languagePcts: [56, 40]
stars: 8
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-23T22:06:45Z"
lastCommitAt: "2026-12-01T21:48:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 50
maintainers: ["aeyakovenko"]
openGraphImageUrl: "https://opengraph.githubassets.com/73dad3ef1626010d4a50a76034542ba380634d2e88b606d83ded2c7cb7334af5/aeyakovenko/3sat"
---

# `3-SAT ∉ DTIME_RAM(O(n))` — Unrestricted-RAM Frontier Campaign

**Goal:** Prove (or map exact end-to-end domino chains & barriers to) an unconditional superlinear time lower bound for `3-SAT` on an unrestricted deterministic logarithmic-word RAM with arbitrary workspace.

## Current Status
- **Status:** Full unrestricted `3-SAT ∉ DTIME_RAM(O(n))` (`tw(G_mut) = Θ(n)` expander writes) remains **OPEN**, **AND we proved & kernel-verified an UNCONDITIONAL UNRESTRICTED-WORKSPACE (`S = Θ(n)`) `3-SAT` LOWER BOUND (`Core-A9`–`Core-A11`, CLOSED & FROZEN):** EVERY deterministic `O(n · log^a n)` `3-SAT` word RAM MUST have dynamic mutation-graph treewidth **`tw(G_mut(M, φ)) = Ω(n / log^{1.718282 a + 8.154846} n)`** (`Ω(n / log^{8.155} n)` at `a = 0`!), surviving **`Ω(n / log^{5.779} n)`** nonuniform advice! **GRAND MILESTONE CYCLE #53 COMPLETE (`100/100` chains mapped; `34/34` frontier pure Lean 4 theorems = `3,253` pure lines!; [`notes/domino-chains-to-superlinear-3sat.md`](https://github.com/aeyakovenko/3sat/blob/HEAD/notes/domino-chains-to-superlinear-3sat.md))**.
