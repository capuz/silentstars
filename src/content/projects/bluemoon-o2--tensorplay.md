---
repo: "bluemoon-o2/TensorPlay"
name: "TensorPlay"
description: "Travel light. Reach the frontier. An open full stack for the next era of AI — one codebase across 11 hardware families."
readmeQualityOk: true
url: "https://github.com/bluemoon-o2/TensorPlay"
homepage: "https://www.tensorplay.cn/"
language: "Python"
languages: ["Python", "C++"]
languagePcts: [63, 24]
topics: ["deep-learning", "neural-networks", "autograd", "compiler", "llm", "machine-learning", "multi-backend", "quantum-computing", "spiking-neural-networks", "tensorplay"]
stars: 6
forks: 0
openIssues: 3
closedIssues: 32
watchers: 0
contributors: 4
recentReleases: 5
createdAt: "2025-08-28T13:54:40Z"
lastCommitAt: "2026-12-28T13:51:38Z"
lastReleaseAt: "2026-12-24T09:43:11Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 90
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/283ae653d88a056d211787ab87b31d978576bb487f9b5d74a21542b40d1c156e/bluemoon-o2/TensorPlay"
discussionCount: 0
---

---

## Why TensorPlay

TensorPlay combines a C++20 tensor core (`P10`), lock-free autograd (`TPX`), a whole-program multi-DSL compiler (`Stax Gen-3`), zero-Python `.play v2` edge binaries, and built-in VMM KV caching in one open codebase across multiple hardware families.

| Dimension | TensorPlay | Conventional Stacks |
| --- | --- | --- |
| **Core & ABI** | C++20 `P10` engine, 128-bit lock-free dispatcher, versioned **C11/C++17 Stable ABI v1.0** | Tightly coupled C++ internals; out-of-tree plugins break across releases |
| **Autograd (`TPX`)** | Explicit DAG, lock-free single-producer / parallel backward, instant activation release, **Compiled Autograd**, **302-op nested Forward AD** | Implicit tape & lock contention; higher small-graph overhead |
| **Frontend & IR** | Native C++20 `GraphCore` IR, PEP 523 `eval_frame`, `PyDict_Watch` **34 ns** guards, zero-frame dispatch, cross-break Autograd | Pure-Python graph tracing, slower cold compile & guard evaluation |
