---
repo: "demohiiiii/rauto"
name: "rauto"
description: "Automate network device configurations with ease. rauto combines minijinja for dynamic command generation and rneter for robust SSH connections (Cisco, Huawei, Juniper, etc.). Supports dry-runs, JSON variables, and custom device profiles."
readmeQualityOk: true
url: "https://github.com/demohiiiii/rauto"
homepage: "https://www.rauto.top"
language: "TypeScript"
languages: ["TypeScript", "Rust", "Svelte"]
languagePcts: [42, 36, 20]
topics: ["cli", "devops", "minijinja", "network-automation", "network-engineering", "router", "rust", "ssh", "switch"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-01-29T07:42:55Z"
lastCommitAt: "2026-12-17T10:11:39Z"
lastReleaseAt: "2026-10-16T06:29:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 77
maintainers: ["demohiiiii", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/66b976ed2ed13bdc62d049ff435d44745059c7d4ea39b418cf005244d3f5fceb/demohiiiii/rauto"
---

# rauto

[English](https://github.com/demohiiiii/rauto/blob/HEAD/README.md) | [简体中文](https://github.com/demohiiiii/rauto/blob/HEAD/README_zh.md)

**The hands for controlling network devices in the AI era.**

[Website](https://rauto.top) · [中文文档](https://github.com/demohiiiii/rauto/blob/HEAD/README_zh.md)

`rauto` is an out-of-the-box Rust-based network automation toolkit for operating network devices through CLI, Web, and agent APIs. It builds on [rneter](https://github.com/demohiiiii/rneter) for SSH session handling and [minijinja](https://github.com/mitsuhiko/minijinja) for command templating, providing a simple, high-performance interface for network engineers, automation developers, and AI-driven workflows that need reliable device access, transaction execution, and multi-device orchestration.

## Quick Start

Install with the recommended script. Linux / macOS:

```bash
curl -fsSL https://raw.githubusercontent.com/demohiiiii/rauto/main/install.sh | sh
```

Windows PowerShell:

```powershell
& ([scriptblock]::Create((irm 'https://raw.githubusercontent.com/demohiiiii/rauto/main/install.ps1')))
```
