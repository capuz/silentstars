---
repo: "lw-xiong/pycalc-pro"
name: "pycalc-pro"
description: "High-performance Python math engine for AI — arithmetic, physics, unit conversion, sequences, safe AST evaluator."
readmeQualityOk: true
url: "https://github.com/lw-xiong/pycalc-pro"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai", "calculator", "cupy", "expression-evaluator", "llm-tools", "math", "math-engine", "numba", "numpy", "physics"]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2025-10-30T11:23:31Z"
lastCommitAt: "2026-12-28T15:45:46Z"
lastReleaseAt: "2025-11-02T09:38:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 68
undervaluedScore: 33
maintainers: ["lw-xiong"]
openGraphImageUrl: "https://opengraph.githubassets.com/83ede8089a73dcbd85baf1b700b41b18fc63f0369978b1ed882bb2db8f297f4a/lw-xiong/pycalc-pro"
discussionCount: 2
promoted: true
---

# PyCalc Pro

PyCalc Pro is a high-performance mathematical computing engine for Python. It provides
arithmetic, transcendental, physics, unit-conversion, and sequence operations with a safe
AST expression evaluator, batch processing, memory pooling, and optional Numba/GPU
acceleration — designed to be simple to import and easy to integrate into AI workflows.

## What changed in this release

The previous version was published with broken packaging (`core`/`interface` as separate
top-level packages, missing `utils`), a phantom C++ shared library that crashed on import,
and GPU/C++ API calls that didn't match the shipped accelerator. This release:

- Repackages everything under one importable `pycalc_pro` package.
- Replaces the unshipped C++ bridge with working NumPy fallbacks (no crash, no phantom `.so`).
- Aligns the GPU/C++ call sites with the actual accelerator API.
- Wires the full math and physics surface through the `PyCalcAI` interface.
- Fixes the Fibonacci sequence generator (was appending the wrong term).
- Adds a pytest suite (70 tests) and CI on every push/PR to `main`.
