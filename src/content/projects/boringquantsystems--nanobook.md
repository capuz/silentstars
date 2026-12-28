---
repo: "BoringQuantSystems/nanobook"
name: "nanobook"
description: "Rust execution layer for Python trading strategies: deterministic LOB whose core matching rules are proved on a Lean 4 model, portfolio backtests, pre-trade risk, and IBKR rebalancing."
readmeQualityOk: true
url: "https://github.com/BoringQuantSystems/nanobook"
homepage: "https://crates.io/crates/nanobook"
language: "Rust"
languages: ["Rust"]
languagePcts: [77]
topics: ["algotrading", "backtesting", "order-matching", "trading-engine", "algorithmic-trading", "binance", "ibkr", "interactive-brokers", "limit-order-book", "order-book"]
stars: 12
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-02-05T14:50:13Z"
lastCommitAt: "2026-12-28T13:33:38Z"
lastReleaseAt: "2026-02-11T12:42:45Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 87
undervaluedScore: 62
maintainers: ["ricardofrantz", "dependabot[bot]", "jac-made[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1150666464/4125977f-9a1e-4b49-bbe6-6bce368af4d2"
---

`nanobook` is a small execution kernel for the part of a trading system that is
easy to underestimate: state. Your Python code can keep doing research,
signals, sizing, and scheduling. nanobook handles the execution mechanics around
that strategy: portfolio accounting, transaction costs, stops, deterministic
limit-order-book simulation, pre-trade risk checks, and optional IBKR
rebalancing.

Eleven laws of its order-book matching are proved in Lean, on a model of the
engine that CI tests against the Rust code on every change.

Use it when you want to ask: "if my strategy emits these target weights, what
exactly happens to cash, holdings, risk checks, order-book events, and audit
logs?"

## Matching rules proved in Lean

The matching engine at the heart of nanobook comes with machine-checked proofs.
Eleven laws of the order book are stated and proved in [Lean 4](https://lean-lang.org),
a proof assistant whose kernel checks every step. The proofs live in
[`verification/lean/`](https://github.com/BoringQuantSystems/nanobook/blob/main/verification/lean/README.md): about 12 000 lines of Lean,
core library only, with no `sorry` and no unchecked shortcuts.
