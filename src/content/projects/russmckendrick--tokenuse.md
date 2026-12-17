---
repo: "russmckendrick/tokenuse"
name: "tokenuse"
description: "A Rust TUI and Desktop app for exploring AI coding tool token and cost usage"
readmeQualityOk: true
url: "https://github.com/russmckendrick/tokenuse"
homepage: "https://www.tokenuse.app"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
topics: ["ai-agents", "claude-code", "codex", "copilot", "cursor", "tokens"]
stars: 40
forks: 9
openIssues: 1
closedIssues: 5
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-04-29T10:09:19Z"
lastCommitAt: "2026-12-17T10:20:24Z"
lastReleaseAt: "2026-05-09T09:40:29Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 42
maintainers: ["russmckendrick", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1224471569/acb6be46-57c5-4445-9b13-faea3056d751"
discussionCount: 0
---

# Token Use

`tokenuse` is a Rust TUI for exploring AI coding tool token and cost usage. It reads session files already written on your machine, appends normalized records to its own archive, and renders a dense terminal dashboard for spend by day, project, tool, model, shell command, and MCP server.

[Website](https://tokenuse.app/) · [Interactive desktop demo](https://tokenuse.app/#dashboard) · [Documentation](https://tokenuse.app/docs/)

There is no Anthropic / OpenAI platform API key, proxy, telemetry endpoint, daemon, or live file watcher. Usage ingestion stays local-only; outbound network is limited to explicit confirmed Config-page downloads, explicit Copilot / Claude.ai / ChatGPT quota sync, or maintainer refresh flags. The Claude.ai and ChatGPT (Codex) quota-sync features are opt-in: they call those services' user-facing usage endpoints only when you trigger a sync, using a session cookie you stored locally in the OS keychain.

## Quick Start

Install the terminal UI with Homebrew:

```bash
brew install russmckendrick/tap/tokenuse
tokenuse
```

Use a terminal at least `120x40`. Smaller terminals show a resize notice instead of the full dashboard.
