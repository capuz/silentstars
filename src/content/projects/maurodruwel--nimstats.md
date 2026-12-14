---
repo: "MauroDruwel/NIMStats"
name: "NIMStats"
description: "📊 Automated hourly benchmarks for 20+ NVIDIA NIM models — interactive dashboard, zero infra, self-hostable. Open-source & community-driven."
readmeQualityOk: true
url: "https://github.com/MauroDruwel/NIMStats"
homepage: "https://nimstats.maurodruwel.be"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [57, 29]
topics: ["ai", "benchmark", "dashboard", "github-actions", "llm", "machine-learning", "nim", "nvidia", "open-source"]
stars: 64
forks: 18
openIssues: 0
closedIssues: 16
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2026-04-27T20:08:00Z"
lastCommitAt: "2026-12-14T10:02:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 44
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/29a50894c06d9f7f064faa6a89bcf6d5ca7a46a36fb5af8b7e0d249d7af041ce/MauroDruwel/NIMStats"
---

> **Community-driven benchmarks for NVIDIA NIM models, with public reliability, latency, and throughput data.**

**[🚀 View Live Dashboard](https://nimstats.maurodruwel.be/) · [📖 Docs](#-quick-start) · [🤝 Contribute](#-contributing) · [💬 Discussions](https://github.com/MauroDruwel/NIMStats/discussions)**

---

## ✨ What is NIMStats?

NIMStats runs hourly NVIDIA NIM benchmarks through GitHub Actions and stores the results in Cloudflare D1. The dashboard uses Cloudflare Pages Functions to read this shared history.

| 🏎️ Hourly Benchmarks | 📊 Interactive Charts | 🔁 Cloudflare D1 | 🌍 Fully Open-Source |
|:---:|:---:|:---:|:---:|
| GitHub Actions | Response time, throughput & trends | Shared benchmark history | Fork and run your own probes |

---

## ⚡ Quick Start

### 1. Fork and clone

```bash
git clone https://github.com/YOUR_ACCOUNT/NIMStats.git
cd NIMStats
```

Get an NVIDIA NIM API key for the benchmark runner. [NVIDIA Build](https://build.nvidia.com)
