---
repo: "Locotir/nexo"
name: "nexo"
description: "Terminal coding agent for any provider. RACE, the Relation Algorithm Context Engine, keeps long sessions sharp without compaction: fewer steps, warm prompt cache, up to 4.6x more work from your quota."
readmeQualityOk: true
url: "https://github.com/Locotir/nexo"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["agent-harness", "ai-agent", "anthropic", "cli", "coding-agent", "coding-assistant", "context-engineering", "context-window", "deepseek", "llm"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-11-03T23:17:36Z"
lastCommitAt: "2026-12-04T19:57:28Z"
lastReleaseAt: "2026-12-03T18:04:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 58
maintainers: ["Locotir"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1444935164/43387c23-c7f5-4f0e-ab39-021aa7dd9f89"
fundingLinks: ["CUSTOM:https://www.paypal.me/locotir"]
---

# nexo

### The coding agent that doesn't run out of context.

**Fewer steps. A fraction of the tokens. Nothing summarized away.**

[**Meet RACE**](#meet-race) · [**Install**](#install) · [**Proof**](#proof) · [**How it works**](#how-it-works) · [**Providers**](#providers) · [**Full guide**](https://github.com/Locotir/nexo/blob/HEAD/nexo/README.md)

```sh
curl -fsSL https://raw.githubusercontent.com/Locotir/nexo/main/install.sh | sh    # Linux and macOS; Windows and source below
```

nexo is a terminal coding agent written in Rust, for any model provider. At its core is **RACE, the Relation Algorithm Context Engine**.
Most agents drag their whole history into each call until the window fills, then squash it into a summary.
RACE keeps the whole history on disk and sends the model a small, cache-friendly view with exactly what the next step needs.
The result: work gets done in fewer steps, and your subscription or API credit goes 1.3x to 4.6x further.
It runs as a full-screen TUI, headless for scripts and CI, or inside editors over the Agent Client Protocol (ACP).
