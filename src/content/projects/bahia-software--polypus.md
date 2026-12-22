---
repo: "Bahia-Software/polypus"
name: "polypus"
description: "Polypus is a distributed quantum computing library designed to optimize the execution of quantum algorithms by distributing computation across available hardware resources."
readmeQualityOk: true
url: "https://github.com/Bahia-Software/polypus"
homepage: "https://bahia-software.github.io/polypus/"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [71, 22]
stars: 20
forks: 0
openIssues: 42
closedIssues: 270
watchers: 0
contributors: 5
recentReleases: 2
createdAt: "2025-05-26T12:05:23Z"
lastCommitAt: "2026-12-22T12:10:53Z"
lastReleaseAt: "2026-11-02T11:02:16Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 70
maintainers: ["DB-FerPra", "KevinPGBahia", "DBFerPra"]
openGraphImageUrl: "https://opengraph.githubassets.com/b38cd663351caa31036b948b1dcafe0c1b36839348b08e5fb8eee1e9c0fa5753/Bahia-Software/polypus"
---

---

Polypus splits shots and optimizer populations across `n_qpus` and runs them on a local simulator, on CESGA's CUNQA distributed QPUs or on the QMIO quantum processor. Changing the target means changing one argument, not the algorithm code.

## Why Polypus

- **From laptop to cluster to real QPU, unchanged.** `infrastructure="local"`, `"cunqa"` or `"qmio"` is the only line that moves.
- **Parallel by design.** Shots and whole optimizer populations are planned in Rust and spread across QPUs; results come back per QPU and merged.
- **Fast where it matters.** Circuits are built, bound and simulated in Rust; parameter binding runs without the GIL, about 3x faster than Qiskit's `assign_parameters`.
- **Safe and reproducible.** Every simulated run reports its seed for an exact replay, and a circuit too large for the memory budget is refused before allocation instead of being OOM-killed.
