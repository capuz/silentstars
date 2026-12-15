---
repo: "PRIDA-TAKON/debim"
name: "debim"
description: "A minimal, Git-native, declarative BIM engine (Building-as-Code) designed for AI agents and humans."
readmeQualityOk: true
url: "https://github.com/PRIDA-TAKON/debim"
language: "Python"
languages: ["Python"]
languagePcts: [86]
stars: 26
forks: 1
openIssues: 6
closedIssues: 314
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-09-16T05:03:28Z"
lastCommitAt: "2026-12-15T09:55:20Z"
lastReleaseAt: "2026-10-15T14:19:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 48
maintainers: ["PRIDA-TAKON"]
openGraphImageUrl: "https://opengraph.githubassets.com/08855fe8a86aa5d55c1c2a37bd40ec494da7fb75ba9ad1050650b6c9a191001d/PRIDA-TAKON/debim"
---

---

> **Tip**
>
> **🤖 Authored &amp; Audited by AI Agent (Antigravity):**  
> This complete 2-storey residential building (`examples/custom_house_10x20/project.debim`) — including architectural spaces, RC structure &amp; piles, roof framing, full MEP (Electrical, Plumbing, Sanitary, Stormwater, HVAC), perimeter fence, and front road — was authored and verified deterministically using `debim validate`, `debim physics`, `debim audit`, and `debim view`. Other directories under `examples/` are retained solely as internal `pytest` regression fixtures and are no longer showcased as user examples.

---

## ⚡ What's New in v2.0.0 — Rust Micro-Core, `ezdxf`-style Python SDK & YAML Ecosystem

**deBIM v2.0.0** is powered by a zero-dependency **Rust Micro-Core (`debim-core`)** shipped inside prebuilt PyPI Hybrid Wheels (Windows, Linux x64/arm64 `musl`, macOS arm64/x64) with both a static CLI (`debim`) and an in-memory PyO3 native module (`debim._core`, `abi3-py311`).
