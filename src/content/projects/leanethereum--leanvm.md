---
repo: "leanEthereum/leanVM"
name: "leanVM"
description: "Minimal zkVM for Ethereum."
readmeQualityOk: true
url: "https://github.com/leanEthereum/leanVM"
homepage: "https://leanvm.org"
language: "Lean"
languages: ["Lean"]
languagePcts: [88]
stars: 232
forks: 122
openIssues: 93
closedIssues: 110
watchers: 8
contributors: 68
recentReleases: 5
createdAt: "2025-07-16T03:51:28Z"
lastCommitAt: "2026-12-14T23:13:34Z"
lastReleaseAt: "2026-11-20T20:20:09Z"
status: "thriving"
tags: ["release_machine", "fork_magnet"]
healthScore: 86
undervaluedScore: 46
maintainers: ["codygunton", "TomWambsgans", "tcoratger"]
openGraphImageUrl: "https://opengraph.githubassets.com/79679cf968fb538c11dadc9e912ebdfb820aee99c59465745a7fada93a947b4a/leanEthereum/leanVM"
---

## security

leanVM is designed for security:

 * 128-bit ROM (64-bit QROM) soundness
 * no proximity gap conjecture
 * end-to-end formal verification
 * a traditional hash function (Keccak-256)

## work in progress

- leanVM is not yet stable
- Formal statements are still under review
- The Lean statements only describe the spec. Proving the Rust implem is faithful to the spec is still WIP.

**leanVM is not (yet) production ready.**

## two provers

In the short term, we provide two Rust implementations of the prover, `stable` (for readability and safety) and `experimental` (includes the latest optimizations). There will eventually be a single prover in this repo.

## bindings

Python, Node.js, Java, Go, Zig and Nim bindings for leanXMSS, leanSPHINCS and their aggregation, released together as `bindings-vX.Y.Z` ([releases](https://github.com/leanEthereum/leanVM/releases?q=bindings&expanded=true)):
