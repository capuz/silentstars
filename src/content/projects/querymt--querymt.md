---
repo: "querymt/querymt"
name: "querymt"
description: "query.mt"
readmeQualityOk: true
url: "https://github.com/querymt/querymt"
homepage: "https://query.mt"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["ai", "llm", "mcp-client", "agentic-framework", "agents"]
stars: 14
forks: 3
openIssues: 57
closedIssues: 91
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2025-04-28T11:28:45Z"
lastCommitAt: "2026-12-01T22:58:07Z"
lastReleaseAt: "2026-03-23T20:49:32Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 91
undervaluedScore: 68
maintainers: ["vigsterkr", "zatevakhin", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b34fd6b115271f782328bb27057418b1f53e148c3135deaa239c7ee125c43b65/querymt/querymt"
discussionCount: 0
---

# QueryMaTe

A unified interface for Large Language Models (LLMs) with support for various providers via a plugin-based architecture.

## Installation

Install the `qmt` and `qmtcode` binaries:

```bash
curl -sSf https://query.mt/install.sh | sh
```

Nightly channel:

```bash
curl -sSf https://query.mt/install.sh | sh -s -- --nightly
```

Windows PowerShell:

```powershell
irm https://query.mt/install.ps1 | iex
```

Windows nightly channel:

```powershell
$env:QMT_CHANNEL='nightly'; irm https://query.mt/install.ps1 | iex
```

Add `querymt` to your `Cargo.toml` with the `extism_host` feature:

```toml
[dependencies]
querymt = { version = "0.2", features = ["extism_host"] }
```
