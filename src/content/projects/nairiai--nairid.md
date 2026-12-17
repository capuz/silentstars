---
repo: "nairiai/nairid"
name: "nairid"
description: "Agent daemon for nairi.ai"
readmeQualityOk: true
url: "https://github.com/nairiai/nairid"
homepage: "https://nairi.ai"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["agents", "ai"]
stars: 25
forks: 3
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2025-08-12T06:39:52Z"
lastCommitAt: "2026-12-17T10:20:33Z"
lastReleaseAt: "2025-10-07T12:50:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 66
maintainers: ["lusavova", "presmihaylov", "0xlucian"]
openGraphImageUrl: "https://opengraph.githubassets.com/f7452d6756814ecf7f6ec5f552d84526aecc2bd53841b6bac325de4fe37aafe6/nairiai/nairid"
---

# nairid

The Nairi daemon - runs your AI coding agents and connects them to the [Nairi platform](https://nairi.ai). nairid bridges AI assistants (Claude Code, Cursor, Codex, OpenCode) with team collaboration platforms like Slack and Discord.

### Supported AI Assistants

- **Claude Code**: Anthropic's official CLI tool for software engineering (default)
- **Cursor**: Popular AI-powered code editor integration
- **Codex**: OpenAI's coding assistant with model selection
- **OpenCode**: Open-source AI coding agent with multi-provider model support

### Supported Platforms

nairid runs on **macOS**, **Linux**, and **Windows** with native binaries for both Intel and ARM architectures.

## Installation

### Via Homebrew (Recommended)

```bash
brew install presmihaylov/taps/nairid
```

To upgrade to the latest version:
```bash
brew upgrade presmihaylov/taps/nairid
```

### From Source
You will need to have Go 1.24 installed:
```bash
git clone https://github.com/nairiai/nairid.git
cd nairid
make build
```

The compiled binary will be available at `bin/nairid`.
