---
repo: "cairn-workspace/cairn"
name: "cairn"
description: "Open-source personal AI agent workspace for macOS & self-hosted machines. Run Claude Code, Codex, OpenCode & more on your own subscriptions—with compounding memory and approval gates."
readmeQualityOk: true
url: "https://github.com/cairn-workspace/cairn"
homepage: "https://cairne.org"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [88]
topics: ["agent", "ai-agents", "hono", "kanban", "mcp", "react", "self-hosted", "sqlite", "task-management", "typescript"]
stars: 7
forks: 1
openIssues: 34
closedIssues: 2345
watchers: 0
contributors: 5
recentReleases: 4
createdAt: "2026-09-08T10:19:18Z"
lastCommitAt: "2026-12-26T12:00:14Z"
lastReleaseAt: "2026-12-23T12:46:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 67
maintainers: ["xiechimon"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1361226985/c01f69ce-84fa-444f-a610-28ef27b8a673"
discussionCount: 1
---

Cairn coordinates your coding agents across the hardware and AI subscriptions you already own. You talk to one **Coordinator**; it delegates work into isolated task threads, runs on your **Mac, Windows PC, or Linux server**, remembers what you correct, and stops to ask before anything irreversible.

## Install

### Let Your Agent Install It (Recommended)

Paste this into Claude Code, Codex, Cursor, or Antigravity:

```text
Install Cairn on this computer:
- macOS: run https://cairne.org/install.sh, then open Cairn.app.
- Windows: run https://cairne.org/install.ps1, then launch Cairn.exe.
```

### Terminal

**macOS**

```sh
curl -fsSL https://cairne.org/install.sh | sh
```

**Homebrew**

```sh
brew tap cairn-workspace/tap && HOMEBREW_CASK_OPTS="--no-quarantine" brew install --cask cairn
```

**Windows**

```powershell
irm https://cairne.org/install.ps1 | iex
```

### Direct Download

Download installers from [GitHub Releases](https://github.com/cairn-workspace/cairn/releases/tag/nsh-preview):
