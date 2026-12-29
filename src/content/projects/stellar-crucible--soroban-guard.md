---
repo: "stellar-crucible/soroban-guard"
name: "soroban-guard"
description: "Static AST security auditing and testkit invariant synthesizer for Soroban smart contracts on Stellar"
readmeQualityOk: true
url: "https://github.com/stellar-crucible/soroban-guard"
homepage: "https://stellar-crucible.github.io/soroban-guard/"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["audit", "rust", "security", "smart-contracts", "soroban", "static-analysis", "stellar"]
stars: 7
forks: 2
openIssues: 6
closedIssues: 24
watchers: 0
contributors: 3
recentReleases: 8
createdAt: "2026-11-24T08:54:20Z"
lastCommitAt: "2026-12-29T17:39:49Z"
lastReleaseAt: "2026-12-29T17:30:00Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "funded", "release_machine"]
healthScore: 94
undervaluedScore: 66
maintainers: ["Temmy2026", "dependabot[bot]", "Slayerp1"]
openGraphImageUrl: "https://opengraph.githubassets.com/4947128cdfec757750fb397595776945804f862360b99ef241b271174582d3c0/stellar-crucible/soroban-guard"
fundingLinks: ["CUSTOM:https://www.drips.network/wave/stellar", "CUSTOM:https://docs.drips.network/wave/maintainers/participating-in-a-wave"]
---

# Soroban Guard

**📖 Documentation: [stellar-crucible.github.io/soroban-guard](https://stellar-crucible.github.io/soroban-guard/)** · **Telegram: [t.me/+_tukd5_0gtM1MzA0](https://t.me/+_tukd5_0gtM1MzA0)**

Static AST security auditing and testkit invariant synthesizer for [Soroban](https://developers.stellar.org/docs/smart-contracts) smart contracts on the Stellar network.

Part of the **Stellar Crucible** smart contract engineering triad:
- [**soroban-testkit**](https://github.com/stellar-crucible/soroban-testkit) — Unit test harnesses, property test strategies, and mock environments.
- [**soroban-guard**](https://github.com/stellar-crucible/soroban-guard) — Static AST security auditing and testkit invariant synthesizer.
- [**soroban-bench**](https://github.com/stellar-crucible/soroban-bench) — Macro-benchmarking, gas regression baselines, and storage rent simulations.

---

## Why Soroban Guard?

Smart contracts on Stellar (Soroban) run as compiled WebAssembly (WASM) inside a host-metered environment. While functional unit testing is essential, relying solely on runtime tests and compiled WASM audits leaves critical security vulnerabilities undiscovered:
