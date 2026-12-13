---
repo: "abird-ai/zerogravity"
name: "zerogravity"
description: "The blazingly fast inference stack you can program live."
readmeQualityOk: true
url: "https://github.com/abird-ai/zerogravity"
homepage: "https://abird.ai/zerogravity"
language: "Rust"
languages: ["Rust", "Cuda"]
languagePcts: [72, 21]
topics: ["ai-engineering", "ai-model", "ai-tools", "high-performance", "inference", "inference-api", "inference-engine", "inference-optimization", "inference-server", "inference-sdk"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-12T14:31:50Z"
lastCommitAt: "2026-12-13T18:15:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 51
maintainers: ["prasannavl"]
openGraphImageUrl: "https://opengraph.githubassets.com/f3bbdf74c5d77d14330bdc821c9d49dd9910bf30fc415dd3402edfcc558299b3/abird-ai/zerogravity"
---

# zerogravity

**The inference stack you can program live.**

Run models and program every layer of inference — from pipelines and kernels to
memory and scheduling. Use the Rust SDK or let your agent inspect, measure and
improve the stack through MCP.

One native runtime. From local models to distributed fleets.

[Quick start](#quick-start) · [Rust SDK](#sdk-at-a-glance) ·
[Make it yours](#make-the-stack-yours) · [Live programming](#live-programming) ·
[Architecture](#architecture) · [Roadmap](#implementation-status-and-roadmap)

## Quick start

### Install

**Linux / macOS**

```sh
curl -fsSL https://raw.githubusercontent.com/abird-ai/zerogravity/main/install.sh | sh
```

**Windows PowerShell**

```powershell
irm https://raw.githubusercontent.com/abird-ai/zerogravity/main/install.ps1 | iex
```

`dev` (default) · `main` (stable) · [version or commit SHA](https://github.com/abird-ai/zerogravity/blob/HEAD/docs/DEVELOPMENT.md#release-installers) — `| sh -s -- <ref>` or `.\install.ps1 <ref>`

### Run

Run a local **Qwen3.5 0.8B or 2B GGUF** with its matching `config.json` and
`tokenizer.json` alongside it:
