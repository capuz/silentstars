---
repo: "burakereno/codex-monitor"
name: "codex-monitor"
description: "Codex Monitor: native macOS menu bar app for local Codex usage limits."
readmeQualityOk: true
url: "https://github.com/burakereno/codex-monitor"
homepage: "https://github.com/burakereno/codex-monitor/releases/latest"
language: "Swift"
languages: ["Swift"]
languagePcts: [96]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-04-30T08:40:57Z"
lastCommitAt: "2026-12-12T21:28:43Z"
lastReleaseAt: "2026-07-07T07:17:34Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 61
undervaluedScore: 25
maintainers: ["burakereno"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1225403308/34aa87f6-43a9-49e2-8c40-bc10b8492992"
---

# Codex Monitor

**Lightweight macOS menu bar Codex usage monitor.** Check your weekly limit and reset time in the menu bar. Turn on the five-hour window in Settings if your plan includes it.

  &nbsp;

## Features

- **5-hour usage** — current Codex rolling-window usage and reset time
- **Weekly usage** — weekly quota status and reset time
- **Credits** — see your credit balance and available limit resets separately when Codex reports them
- **Token usage on this Mac** — daily and monthly totals from local session logs, including sessions resumed from earlier months
- **Dashboard** — open Codex usage in your browser
- **Menu bar display modes** — compact native status item layouts
- **Dock controls** — optionally show the Dock icon and 5-hour value badge
- **Refresh** — manually refresh local Codex usage state
- **One-click in-app updates** — checks GitHub releases, downloads the latest DMG, and installs it
- **Account limits** — Codex Monitor asks `codex app-server --listen stdio://` for limits. It never starts tasks or sends prompts to a model.
- **Native macOS** — SwiftUI + AppKit, runs as a menu bar app
