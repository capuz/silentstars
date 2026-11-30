---
repo: "MenkeTechnologies/zshrs"
name: "zshrs"
description: "zshrs => zsh Superset"
readmeQualityOk: true
url: "https://github.com/MenkeTechnologies/zshrs"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
stars: 21
forks: 5
openIssues: 0
closedIssues: 7
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-04-25T00:57:41Z"
lastCommitAt: "2026-11-30T15:18:53Z"
lastReleaseAt: "2026-06-10T05:17:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 50
maintainers: ["MenkeTechnologies"]
openGraphImageUrl: "https://opengraph.githubassets.com/2930c5833a903e7218237f41929058487e4ec514cbb2caf07798364f565b82a6/MenkeTechnologies/zshrs"
---

### `[THE FIRST JIT-COMPILED UNIX SHELL]`

> *"No fork, no problems."*

The first Unix shell to JIT-compile to native machine code. Bytecode alone is no longer a first: Nushell's IR compiler and evaluator landed in 0.96.0 and became its default evaluator in 0.98.0 — but that IR is interpreted, compiled per parse, and discarded at process exit. zshrs compiles every command (interactive, script, function, sourced file) to fusevm bytecode with fused superinstructions, hands hot blocks to a tiered Cranelift JIT that emits x86-64/aarch64 machine code, and persists the bytecode across processes in rkyv images. No shell before it ran shell source as native code.
