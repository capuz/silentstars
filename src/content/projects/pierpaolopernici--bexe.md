---
repo: "PierpaoloPernici/bexe"
name: "bexe"
description: "A fast, lightweight terminal UI for launching and monitoring Basalt inference servers. Built with Rust."
readmeQualityOk: true
url: "https://github.com/PierpaoloPernici/bexe"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["basalt", "llm", "llm-inference", "local-llm", "rex", "rust", "tui"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-19T18:33:07Z"
lastCommitAt: "2026-12-26T10:27:43Z"
lastReleaseAt: "2026-12-25T22:25:14Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 47
maintainers: ["PierpaoloPernici"]
openGraphImageUrl: "https://opengraph.githubassets.com/771af389d8e36958c7486d04b82bdc1ec7630b7db6f8ef6581995efbaf84446f/PierpaoloPernici/bexe"
---

Bexe is a lightweight terminal UI written in Rust for launching and monitoring [Basalt](https://github.com/jesdga95/basalt) inference servers.

Browse configurations, preview model settings, launch inference servers and monitor live performance — all without leaving your terminal.

- Interactive configuration picker
- Crystallization, a persistent Home matrix for loading, placement and inference
- Live prefill and decode throughput
- GPU and VRAM monitoring
- Real-time server logs and request statistics
- Live model loading, sleep, wake and unload controls
- Graceful server shutdown
- Script-friendly CLI
- Optional terminal integration with Rex and Orca

## Quick start

Install the latest prebuilt binary:

**Linux**

```sh
curl -fsSL https://github.com/PierpaoloPernici/bexe/releases/latest/download/install.sh | sh
```

**Windows (PowerShell)**

```powershell
irm https://github.com/PierpaoloPernici/bexe/releases/latest/download/install.ps1 | iex
```

Pin a release with `BEXE_VERSION=v0.2.1` or set a custom destination with `BEXE_INSTALL_DIR=...`. Alternatively, build from source from the repository root with Rust 1.88 or newer:

```sh
cargo install --locked --path .
```
