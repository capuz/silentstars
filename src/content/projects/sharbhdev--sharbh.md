---
repo: "SharbhDev/sharbh"
name: "sharbh"
description: "Local-first Rust runtime designed to isolate code agents and keep secrets outside child processes. Deny-by-default permissions, hidden test checks, and tamper-evident rollback. Apache-2.0. v0.0.1 holds specs and check tools."
readmeQualityOk: true
url: "https://github.com/SharbhDev/sharbh"
homepage: "https://sharbh.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["ade", "agentic-development", "cedar-policy", "ide", "local-first", "mcp", "rust", "sandbox", "terminal", "sharbh"]
stars: 26
forks: 10
openIssues: 562
closedIssues: 60
watchers: 0
contributors: 7
recentReleases: 7
createdAt: "2026-12-19T12:05:55Z"
lastCommitAt: "2026-12-27T12:48:24Z"
lastReleaseAt: "2026-12-27T04:47:41Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 63
undervaluedScore: 45
maintainers: ["sarvex", "krishna-bairagi"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1503205780/4a3d1caf-76eb-4767-9c91-1f1e3cb28dd6"
discussionCount: 0
---

Pronounced <strong><code>SHAHRB</code></strong> (<code>/ʃɑːrb/</code>). One immutable pure-Rust kernel in five monotonic layers runs six native surfaces with CoW worktrees, secret-injecting srx-proxy, and fail-closed Cedar policies.<br />
  Zero Docker · Zero leaked secrets · Zero telemetry by default.

## `0.0.1` Trust Strip

| Status Tier | What Exists Today (`VERSION 0.0.1`) | Proof Time &amp; Command |
| :--- | :--- | :--- |
| **`Docs & Specs Today`** | Architecture specs, `15` core principles, `31` ADRs, clean-room tool dossiers, and static `0 B JS` proof receipts on [sharbh.dev/contain/](https://sharbh.dev/contain/). | `< 60 s` in any browser (zero install, zero JS). |
| **`Source-Build Experimental (0.0.1)`** | `44` workspace crates compiling from source (`srx scan`, `srx init`, `srx wrap`, `srx demo --json`). Cedar Gate Tier-3 caveat: macOS Seatbelt reports `BestEffort`. | Minutes from local clone (Rust `1.92.0+`): `cargo run -p srx -- demo --json` |
