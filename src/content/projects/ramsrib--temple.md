---
repo: "ramsrib/temple"
name: "temple"
description: "Native macOS app to run and manage Claude Code, Codex, and Antigravity CLI sessions across projects and remote SSH hosts"
readmeQualityOk: true
url: "https://github.com/ramsrib/temple"
homepage: "https://sriramb.com/projects/temple"
language: "Swift"
languages: ["Swift"]
languagePcts: [98]
topics: ["cli", "codex", "libghostty", "macos", "native", "terminal", "agent-ide", "ai-coding-agents", "antigravity", "claude-code"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-10T19:10:35Z"
lastCommitAt: "2026-12-15T23:38:35Z"
lastReleaseAt: "2026-07-23T15:24:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 51
maintainers: ["ramsrib", "mentes-dev[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1296828280/e3a17c6c-a237-48d0-bedc-7b8757896d07"
---

# Temple

A free, open-source native macOS app for running and organizing
[Claude Code](https://claude.com/claude-code),
[OpenAI Codex CLI](https://github.com/openai/codex), and Antigravity (`agy`)
sessions across your projects and SSH hosts. Built with SwiftUI and Ghostty's
`libghostty`, every session runs in a real terminal tab, grouped by project,
with live status and instant switching.

## Install

```sh
brew install --cask ramsrib/tap/temple
```

Or download the latest `Temple-vX.Y.Z-arm64.dmg` from
[Releases](https://github.com/ramsrib/temple/releases) and drag **Temple** to
Applications.

To update:

```sh
brew upgrade --cask temple
```

**Requirements:** macOS 14 or later on Apple Silicon, with at least one of
Claude Code, Codex and Antigravity's CLI (`agy`) installed. Temple finds them
on your PATH, and you can set a different path for each in Settings.

## Features

**Sessions in one place**
