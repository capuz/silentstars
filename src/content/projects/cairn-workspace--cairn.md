---
repo: "cairn-workspace/cairn"
name: "cairn"
description: "One assistant. All your agents. Talk to one assistant that runs your coding agents on the subscriptions and computers you already have. Open source and self-hosted."
readmeQualityOk: true
url: "https://github.com/cairn-workspace/cairn"
homepage: "https://cairne.org"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [87]
topics: ["agent", "ai-agents", "hono", "mcp", "self-hosted", "sqlite", "task-management", "typescript", "workspace", "ai-coding"]
stars: 7
forks: 1
openIssues: 78
closedIssues: 2672
watchers: 0
contributors: 5
recentReleases: 4
createdAt: "2026-09-08T10:19:18Z"
lastCommitAt: "2026-12-29T17:33:34Z"
lastReleaseAt: "2026-12-27T07:42:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 67
maintainers: ["xiechimon"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1361226985/c01f69ce-84fa-444f-a610-28ef27b8a673"
discussionCount: 1
---

Talk to one assistant instead of switching between coding agents and accounts. Cairn is open source, and that assistant is the **Coordinator**: describe the outcome, and it splits the work into isolated tasks for the agents you already use. They run on your own **Mac, Windows PC, or Linux server**, with the AI subscriptions you already pay for. It stops to ask only when you need to decide, or before anything irreversible.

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

Download installers from [GitHub Releases](https://github.com/cairn-workspace/cairn/releases/tag/nsh-stable):
