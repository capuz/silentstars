---
repo: "paiml/xpile"
name: "xpile"
description: "Contract-driven polyglot transpile workbench. Python/C/C++/Rust/Ruchy/Lean ↔ Rust/Ruchy/PTX/WGSL/SPIR-V, with provable contracts at every layer."
readmeQualityOk: true
url: "https://github.com/paiml/xpile"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
stars: 5
forks: 0
openIssues: 13
closedIssues: 51
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-15T13:45:44Z"
lastCommitAt: "2026-12-18T14:36:04Z"
lastReleaseAt: "2026-06-12T06:40:06Z"
status: "thriving"
tags: ["solo_builder", "under_pressure"]
healthScore: 96
undervaluedScore: 56
maintainers: ["paiml-fleet[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/75b3846f9c000085d7ed52c98470d7112041d6aa5d59a1e9dd256d34d8c15c31/paiml/xpile"
---

---
schema_version: "1.0"
kind: cli
entrypoints: [crates/xpile/src/main.rs]
---

# xpile

**A polyglot transpile workbench where every construct is carried by a
machine-checked contract.** xpile lowers four source languages through one
canonical meta-HIR and emits to nine backends — so the same program can target
Rust, WebAssembly, a GPU, or a Lean 4 proof. Its distinguishing promise:
*transpile-success means the output compiles and matches the source's
semantics.* When xpile cannot guarantee that for a construct, it refuses at
transpile time with a reason instead of emitting code that silently diverges.

## Quickstart

```text
cargo install xpile
```

```python
# factorial.py
def factorial(n: int) -> int:
    return 1 if n <= 1 else n * factorial(n - 1)
```
