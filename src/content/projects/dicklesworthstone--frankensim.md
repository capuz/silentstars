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
stars: 87
forks: 16
openIssues: 13
closedIssues: 2
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-07-06T01:53:04Z"
lastCommitAt: "2026-12-10T18:48:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 26
maintainers: ["Dicklesworthstone"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1290489583/a8671c6b-128f-495e-9957-537548d238eb"
---

# FrankenSim

FrankenSim is an active Rust source workspace for deterministic geometry, certified numerics, meshing, execution, evidence, and design-ledger infrastructure for simulation and design optimization.

The tree contains 201 `fs-*` crate directories: 179 in the native Cargo workspace
and 22 standalone workspaces listed below. They include numerical kernels,
geometry representations, meshing, physics, solvers, adjoints, optimization,
imaging, evidence, packaging and ledger implementations, together with their
contracts and tests. Three of the standalone workspaces depend on no FrankenSim
crate: `fs-demo-physics-wasm`, `fs-heatmap-wasm` and `fs-lenia-wasm` are
browser surfaces for the CMA-ES explainer site (their only dependency is
`wasm-bindgen`). The rest build on in-tree `fs-*` crates (including
`fs-g1-train`, the transformer, Muon and PPO core that `fs-cmaes-viz-wasm` pulls
in under its `g1-learned` feature, which routes portable `f32` transcendentals
through in-tree L0 `fs-math::det`).
