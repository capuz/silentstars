---
repo: "Dicklesworthstone/frankensim"
name: "frankensim"
description: "Certified simulation and design kernel for Rust: geometry, meshing, physics solvers, optimization, and rendering in one contract-backed workspace."
readmeQualityOk: true
url: "https://github.com/Dicklesworthstone/frankensim"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["computational-geometry", "finite-element-method", "numerical-methods", "optimization", "physics-simulation", "rust", "scientific-computing", "simulation", "wasm"]
stars: 88
forks: 16
openIssues: 16
closedIssues: 2
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-07-06T01:53:04Z"
lastCommitAt: "2026-12-18T05:46:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 25
maintainers: ["Dicklesworthstone"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1290489583/a8671c6b-128f-495e-9957-537548d238eb"
---

# FrankenSim

FrankenSim is an active Rust source workspace for deterministic geometry, certified numerics, meshing, execution, evidence, and design-ledger infrastructure for simulation and design optimization.

The tree contains 169 `fs-*` crate directories: 164 in the native Cargo workspace
and 5 standalone workspaces listed below. They include numerical kernels,
geometry representations, meshing, physics, solvers, adjoints, optimization,
imaging, evidence, packaging and ledger implementations, together with their
contracts and tests. The browser bindings that used to have one crate each are
now modules of `fs-wasm`, and the end-to-end campaigns are modules of
`fs-flagship-e2e`.
