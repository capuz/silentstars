---
repo: "mevarx/Perrin"
name: "Perrin"
description: "Perrin is a lightweight, high-performance terminal AI agent Harness written in Go. It operates directly inside your terminal, assisting you with code generation, debugging, refactoring, file inspection, and command execution."
readmeQualityOk: true
url: "https://github.com/mevarx/Perrin"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["cli", "go", "golang", "golang-cli", "mcp-server"]
stars: 7
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 7
createdAt: "2026-07-25T05:24:32Z"
lastCommitAt: "2026-12-04T04:38:19Z"
lastReleaseAt: "2026-10-02T13:27:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 66
maintainers: ["mevarx", "SultanGun"]
openGraphImageUrl: "https://opengraph.githubassets.com/aa48a90f984064da6dbf4af7a3a0dee466ed0268dd9411aa64b7848998efcd0f/mevarx/Perrin"
---

# Perrin

**An AI agent harness built around Go.**

[Install](#install) · [Quickstart](#quickstart) · [Capabilities](#capabilities) · [Commands & Keys](#commands--keys) · [Configuration](#configuration) · [Docs](#docs)

Perrin is a single-binary Go AI agent harness for orchestrating tools, multi-provider subagents, MCP servers, lifecycle hooks, and local or cloud models from one terminal runtime.

---

## Install

```bash
npm install -g perrin-cli
```

```bash
# One-shot without global install
npx perrin-cli
bunx perrin-cli

# Go toolchain (Go 1.26.11+)
go install github.com/mevarx/Perrin/cmd/perrin@latest

# From source
git clone https://github.com/mevarx/Perrin.git
cd Perrin
go build -o perrin ./cmd/perrin/
```

Pre-built binaries for Linux, macOS, and Windows (`amd64` / `arm64`) are attached to [GitHub Releases](https://github.com/mevarx/Perrin/releases).

---

## Quickstart

```bash
perrin
```

Perrin starts immediately without blocking on network probes. Inside the TUI:
