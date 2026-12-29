---
repo: "vfarcic/dot-agent-deck"
name: "dot-agent-deck"
description: "DOT Deck (dot-agent-deck): run Claude Code, Codex, OpenCode and other AI coding agents in parallel, in a desktop app or your terminal, and orchestrate and dispatch their work. A software factory with people in the loop."
readmeQualityOk: true
url: "https://github.com/vfarcic/dot-agent-deck"
homepage: "https://deck.devopstoolkit.ai"
language: "Rust"
languages: ["Rust"]
languagePcts: [87]
topics: ["agent-orchestration", "ai-agents", "claude-code", "codex", "coding-agents", "desktop-app", "developer-tools", "multi-agent", "opencode", "rust"]
stars: 146
forks: 23
openIssues: 32
closedIssues: 1275
watchers: 2
contributors: 10
recentReleases: 0
createdAt: "2026-03-22T01:22:07Z"
lastCommitAt: "2026-12-29T11:57:44Z"
lastReleaseAt: "2026-04-01T10:42:41Z"
status: "thriving"
tags: []
healthScore: 99
undervaluedScore: 40
maintainers: ["vfarcic", "renovate[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1bb5f23aa6775c9446206f986f0cd8b12a90788a62bd4f0212e0baa72745fbc6/vfarcic/dot-agent-deck"
discussionCount: 1
---

# DOT Deck (`dot-agent-deck`)

**Run several AI coding agents at once — Claude Code, Codex, OpenCode and others — and see what every one of them is doing, in a desktop app or in your terminal.**

## Install

**The desktop app** (macOS on Apple Silicon and Linux amd64): download the `.dmg` or the `.deb` from the [latest release](https://github.com/vfarcic/dot-agent-deck/releases/latest); [Installation → Desktop app](https://deck.devopstoolkit.ai/docs/installation.md) says how to install it.

**The terminal UI and the CLI** (macOS and Linux; Windows through WSL):

```bash
brew tap vfarcic/tap && brew install dot-agent-deck
```

No Homebrew? [Installation](https://deck.devopstoolkit.ai/docs/installation.md) has the desktop app's details, the binary download and Nix.

## Your first agent

**In the desktop app:** open it, and press **Start daemon** if its Dashboard offers it. Press **New agent**, choose the daemon, browse to your project and press **Use this directory**, then check **Command** (for example `claude`) and press **Create agent**.

**In the terminal UI:**
