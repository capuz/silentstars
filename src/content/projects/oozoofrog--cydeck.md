---
repo: "oozoofrog/cydeck"
name: "cydeck"
description: "Native macOS menu bar & X-Ray Metal HUD hardware monitor + token-budgeted local MCP server for AI coding agents"
readmeQualityOk: true
url: "https://github.com/oozoofrog/cydeck"
homepage: "https://oozoofrog.dev/cydeck/"
language: "Swift"
languages: ["Swift"]
languagePcts: [100]
topics: ["claude-code", "codex", "cursor", "hardware-monitor", "macos", "mcp", "mcp-server", "menu-bar", "metal", "model-context-protocol"]
stars: 12
forks: 0
openIssues: 2
closedIssues: 16
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-18T23:14:50Z"
lastCommitAt: "2026-12-17T05:33:41Z"
lastReleaseAt: "2026-12-14T08:58:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 57
maintainers: ["oozoofrog"]
openGraphImageUrl: "https://opengraph.githubassets.com/83d11ef9227107a5a85eb726f2b1f32df3735a75f3492a90853d6f98dd407361/oozoofrog/cydeck"
---

# Cydeck

Cydeck (formerly AIStats) is a native Swift macOS menu bar hardware monitor. Its local MCP server limits each tool call response to 4 KiB.

Free · MIT License · `macOS 14+` · Apple Silicon & Intel Universal · Local monitoring · No analytics or account required · 11 app languages · English CLI and MCP server

[For humans](#for-humans) | [For coding agents](#for-coding-agents) | [Performance](#performance) | [Build from source](#build-from-source)

## For humans

### Install

```sh
# Homebrew Cask (installs Cydeck.app + puts `cydeck` CLI on PATH)
brew install --cask oozoofrog/tap/cydeck && open -a Cydeck
```

| Get it | Link |
|---|---|
| Apple-notarized Universal DMG (Developer ID signed + double-notarized + stapled) | [Cydeck-1.12.0-universal.dmg](https://github.com/oozoofrog/cydeck/releases/download/v1.12.0/Cydeck-1.12.0-universal.dmg) |
| Landing page | [oozoofrog.dev/cydeck](https://oozoofrog.dev/cydeck/) |
| Swiftal, the open-source background-layout Metal UI DSL that draws the HUD and charts | [github.com/oozoofrog/Swiftal](https://github.com/oozoofrog/Swiftal) |

Requires macOS 14 or later. Only the current user's processes are readable (others need root).
