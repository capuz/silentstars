---
repo: "851-labs/codevisor"
name: "codevisor"
description: "The fastest native app for agentic engineering."
readmeQualityOk: true
url: "https://github.com/851-labs/codevisor"
homepage: "https://codevisor.dev"
language: "TypeScript"
languages: ["TypeScript", "Swift"]
languagePcts: [50, 45]
topics: ["acp", "agent-client-protocol", "agentic-coding", "ai", "ai-agents", "claude-code", "coding-agent", "coding-assistant", "desktop-app", "developer-tools"]
stars: 33
forks: 4
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-07-01T02:41:46Z"
lastCommitAt: "2026-12-22T20:14:31Z"
lastReleaseAt: "2026-07-01T19:20:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 44
maintainers: ["dylanplayer", "pondorasti"]
openGraphImageUrl: "https://opengraph.githubassets.com/e65a5517a9946059f4ad510475bc2482ed277f144af10ad5bf2a5f7006f32433/851-labs/codevisor"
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
