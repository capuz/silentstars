---
repo: "seunggabi/claude-dashboard"
name: "claude-dashboard"
description: "k9s-style TUI for managing Claude Code sessions via tmux"
readmeQualityOk: true
url: "https://github.com/seunggabi/claude-dashboard"
language: "Go"
languages: ["Go"]
languagePcts: [93]
topics: ["bubbletea", "claude", "cli", "go", "k9s", "session-manager", "tmux", "tui", "claude-code", "terminal"]
stars: 40
forks: 5
openIssues: 0
closedIssues: 40
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-02-08T19:21:25Z"
lastCommitAt: "2026-12-05T19:38:33Z"
lastReleaseAt: "2026-02-12T05:12:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 97
undervaluedScore: 35
maintainers: ["seunggabi"]
openGraphImageUrl: "https://opengraph.githubassets.com/481d792f5a4ba96620919c880eb6b141c06ce966d141c723fe29637e2b89d5f6/seunggabi/claude-dashboard"
fundingLinks: ["GITHUB:https://github.com/seunggabi"]
---

# claude-dashboard

**k9s-style TUI for managing Claude Code sessions with real-time monitoring, conversation history, and process-based session detection.**

---

## Demo

## Quick Start

### Homebrew

```bash
brew install seunggabi/tap/claude-dashboard
```

### Install script

```bash
curl -fsSL https://raw.githubusercontent.com/seunggabi/claude-dashboard/main/install.sh | bash
```

This installs the binary to `~/.local/bin`. To install it under a different name:

```bash
curl -fsSL https://raw.githubusercontent.com/seunggabi/claude-dashboard/main/install.sh | bash -s -- --name <your-binary-name>
```

### Go

```bash
go install github.com/seunggabi/claude-dashboard/cmd/claude-dashboard@latest
```

### From source

```bash
git clone https://github.com/seunggabi/claude-dashboard.git
cd claude-dashboard
make install
```

### First run

```bash
claude-dashboard   # Launch the TUI dashboard
```

On the first run in a terminal, claude-dashboard offers to set up its tmux integration. It shows exactly what would change and asks `[y/N]`. **Nothing is modified unless you answer `y`.** If you decline, you are not asked again; run `claude-dashboard setup` whenever you want it.

Setup:
