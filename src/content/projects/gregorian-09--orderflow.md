---
repo: "gregorian-09/orderflow"
name: "orderflow"
description: "Low-latency market microstructure analytics and execution/OMS platform with a Rust core, stable C ABI, Python/Java bindings, provider adapters, replay, persistence, risk controls, and operational dashboard."
readmeQualityOk: true
url: "https://github.com/gregorian-09/orderflow"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
stars: 10
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2026-03-06T11:22:04Z"
lastCommitAt: "2026-12-07T12:31:53Z"
lastReleaseAt: "2026-12-07T11:43:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 59
maintainers: ["gregorian-09"]
openGraphImageUrl: "https://opengraph.githubassets.com/79da8a5fb1c0c242a920ce150ae22b17adba11665317298536757f2069d6ce85/gregorian-09/orderflow"
---

# Orderflow

**Build market-data and execution systems with explicit boundaries.** Orderflow
is a Rust-first toolkit for normalizing market events, maintaining books and
analytics, evaluating signals, and managing order lifecycles. C, Python, and
Java bindings make the native engine available to applications in those
languages.

Orderflow supplies reusable components; the integrating application connects
them and owns strategy decisions, account and instrument policy, credentials,
and permission to trade. A successful build, simulation, or protocol session
does not certify a provider or make a strategy production-safe.

## How the pieces fit

```mermaid
flowchart LR
    FEED[Market-data provider] --> ADAPTER[Adapters and normalization]
    ADAPTER --> RUNTIME[Runtime]
    RUNTIME --> STATE[Books and analytics]
    STATE --> SIGNAL[Signals]
    SIGNAL --> HOST[Your application]
    HOST --> GATE[Readiness and risk]
    GATE --> OMS[Execution and OMS]
    OMS --> VENUE[Execution venue]
    RUNTIME --> STORE[Persistence and replay]
    OMS --> STORE
    STORE -. evidence for review .-> HOST
```
