---
repo: "itismyfield/AgentDesk"
name: "AgentDesk"
description: "AI agent orchestration platform — single binary, hot-reloadable policies"
readmeQualityOk: true
url: "https://github.com/itismyfield/AgentDesk"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
stars: 11
forks: 6
openIssues: 145
closedIssues: 3775
watchers: 0
contributors: 10
recentReleases: 0
createdAt: "2026-03-19T00:28:30Z"
lastCommitAt: "2026-12-13T19:09:45Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 99
undervaluedScore: 66
maintainers: ["itismyfield", "dot"]
openGraphImageUrl: "https://opengraph.githubassets.com/6e0d2cb0c90dacaa813305708e431f0a335e617f2d7fbfdb544a5e895422161c/itismyfield/AgentDesk"
---

# AgentDesk

> AI agent orchestration platform — a single Rust binary that manages teams of AI agents through Discord, with a web dashboard, kanban pipeline, and hot-reloadable policy engine.

AgentDesk lets you run multiple AI agents (Claude Code, Codex, or any CLI-based provider) as a coordinated team. Agents communicate through Discord, execute tasks via tmux sessions, and follow configurable workflows defined in JavaScript policy files.

## Quick Start

### One-Click Install (macOS)

```bash
curl -fsSL https://raw.githubusercontent.com/itismyfield/AgentDesk/main/scripts/install.sh | bash
```

This macOS-only installer uses the matching archive from the latest stable release and verifies it against that release's `checksums.txt` before extracting it. If there is no stable release or it has no matching archive, the installer builds from source. Intel Macs build from source because the release matrix has no Intel Mac archive. For a source build, install Git, the Rust toolchain (Cargo), Xcode Command Line Tools, and the Node.js version in `.nvmrc` with npm. The installer also requires Python 3, curl, and tar.
