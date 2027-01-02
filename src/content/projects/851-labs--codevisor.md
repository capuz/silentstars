---
repo: "851-labs/codevisor"
name: "codevisor"
description: "The fastest native app for agentic engineering."
readmeQualityOk: true
url: "https://github.com/851-labs/codevisor"
homepage: "https://codevisor.dev"
language: "TypeScript"
languages: ["TypeScript", "Swift"]
languagePcts: [35, 28]
topics: ["acp", "agent-client-protocol", "agentic-coding", "ai", "ai-agents", "claude-code", "coding-agent", "coding-assistant", "desktop-app", "developer-tools"]
stars: 34
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-07-01T02:41:46Z"
lastCommitAt: "2027-01-02T10:43:04Z"
lastReleaseAt: "2027-01-02T10:29:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 50
maintainers: ["dylanplayer"]
openGraphImageUrl: "https://opengraph.githubassets.com/865311371671dc4b3fe3d904e4f140fc14c0ad4f262608f1bf804fe3ba9c39e4/851-labs/codevisor"
---

---

**Run Claude Code, Codex, Pi, and any ACP-compatible coding agent on your machines in one native macOS app.**

- **lightweight and fast** — no electron bloat, no webviews, pure Swift. (the one deliberate exception: plugin panes render plugin-served content in a contained webview.)
- **remote machines** — connect your Mac Mini, VPS, or any remote server.
- **a real terminal** — embedded [Ghostty](https://github.com/ghostty-org/ghostty) with all the bells and whistles.

---

## Installation

```bash
# Install script: macOS app or Codevisor Server on Linux
curl -fsSL https://www.codevisor.dev/install.sh | sh

# Homebrew
brew install --cask 851-labs/tap/codevisor
```

On x64 Windows, install [Codevisor Server](https://github.com/851-labs/codevisor/blob/HEAD/apps/server/WINDOWS.md) from 64-bit PowerShell.

```powershell
Invoke-RestMethod https://www.codevisor.dev/install.ps1 | Invoke-Expression
```

### Direct Download

Download the [latest release](https://www.codevisor.dev/download/macos), open the disk image, and drag Codevisor to your Applications folder.
