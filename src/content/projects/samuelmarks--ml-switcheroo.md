---
repo: "SamuelMarks/ml-switcheroo"
name: "ml-switcheroo"
description: "{PyTorch, JAX, Flax NNX, MLX, Keras, TensorFlow, Pax} ↔ {StableHLO, MLIR} ↔ {AMD RDNA, NVIDIA SASS}"
readmeQualityOk: true
url: "https://github.com/SamuelMarks/ml-switcheroo"
homepage: "https://samuelmarks.github.io/ml-switcheroo"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2025-11-30T21:57:01Z"
lastCommitAt: "2026-12-29T22:31:26Z"
lastReleaseAt: "2026-12-24T04:36:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 67
maintainers: ["SamuelMarks"]
openGraphImageUrl: "https://opengraph.githubassets.com/acfcb3bc7339498ce7f34987e2d3df332d9c3130e99e7342122d034fdca24603/SamuelMarks/ml-switcheroo"
---

ml-switcheroo 🔄🦘
==================

**A Universal Compiler for Deep Learning: From High-Level APIs to Hardware Assembly.**

*Usable via either the `ml_switcheroo` command or its CLI emoji alias `🔄🦘`.*

**ml-switcheroo** has evolved from a simple AST transpiler into a deterministic **Universal Compiler** for Machine Learning. It enables conversion between distinct levels of the ML stack: from high-level frameworks (PyTorch, JAX, Apple MLX, Keras 3), down to hardware assembly (NVIDIA SASS, AMD RDNA) and visual documentation formats (TikZ, HTML, LaTeX). **Note: Conversion to intermediate representations like StableHLO is currently in alpha/experimental state and is not yet loss-less.**

It solves the $O(N^2)$ interoperability problem using a **Hub-and-Spoke** architecture. Instead of writing translators for every pair of languages, we map every dialect to a central **Abstract Standard** (Hub).
