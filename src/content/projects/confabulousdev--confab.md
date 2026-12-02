---
repo: "ConfabulousDev/confab"
name: "confab"
description: "Open-source CLI for syncing Claude Code and Codex session transcripts — backup, search, and share your AI coding sessions. Self-hosted backend support."
readmeQualityOk: true
url: "https://github.com/ConfabulousDev/confab"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["analytics", "claude-code", "cli", "golang", "anthropic", "developer-tools", "open-source", "self-hosted", "session-management", "codex"]
stars: 10
forks: 5
openIssues: 1
closedIssues: 2
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2026-01-10T18:33:15Z"
lastCommitAt: "2026-12-01T23:57:20Z"
lastReleaseAt: "2026-03-01T05:14:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 60
maintainers: ["mkjt2", "galois-cf", "pascal-cf"]
openGraphImageUrl: "https://opengraph.githubassets.com/a435384590516440751d7f8dee3f24411ed25186837c9fe22d74b709d99dd90f/ConfabulousDev/confab"
---

# confab

`confab` is the CLI for Confabulous Code. Sync and explore Claude Code, Codex, OpenCode, and Cursor sessions. Connect `confab` to your Confabulous Code backend to capture transcripts in real time for exploration, sharing, and analysis.

Your `claude`, `codex`, `opencode`, and `cursor` workflows stay unchanged.

User guides and the full command reference are at [code-docs.confabulous.dev](https://code-docs.confabulous.dev/cli/overview/).

## Install

Supported on macOS and Linux.

```bash
curl -fsSL https://raw.githubusercontent.com/ConfabulousDev/confab/main/install.sh | bash
# Follow the instructions to add confab to your PATH
confab setup --backend-url https://confab.yourcompany.com
```

`confab setup` detects providers (`claude`, `codex`, `opencode`, `cursor-agent` on `PATH`, or a present state dir such as `~/.cursor`) and wires each one. Claude Code, Codex, OpenCode, and Cursor sessions sync in the same setup pass.
