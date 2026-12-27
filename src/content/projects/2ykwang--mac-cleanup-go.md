---
repo: "2ykwang/mac-cleanup-go"
name: "mac-cleanup-go"
description: "TUI macOS cleaner that scans caches/logs, shows sizes/paths, lets you select what to delete before Trash."
readmeQualityOk: true
url: "https://github.com/2ykwang/mac-cleanup-go"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["cleanup", "macos", "caches", "clean", "disk-cleanup", "mac-cleanup", "optimize", "terminal-ui", "tui", "cli"]
stars: 471
forks: 12
openIssues: 0
closedIssues: 17
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-01-01T14:34:49Z"
lastCommitAt: "2026-12-27T16:41:45Z"
lastReleaseAt: "2026-01-04T09:30:54Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 27
maintainers: ["2ykwang", "dependabot[bot]", "Copilot"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1126268155/d02f2a90-d40e-48b5-92f3-a9157c470ce9"
discussionCount: 0
---

## Overview

- Select items that take up space and delete them yourself.
- By default, items go to Trash; only Trash, Shell History Residue, Docker and Docker Volumes delete permanently.
- Risky categories are unselected by default; even when selected, items are auto-excluded. (Include them in Preview to delete.)
- Manual categories show guides only.
- Scope: caches/logs/temp and selected app data (no system optimization or uninstaller).

## Quick Start

**1) Install**

```bash
brew install mac-cleanup-go
```

Or download the archive from [GitHub Releases](https://github.com/2ykwang/mac-cleanup-go/releases).

**2) Optional: Full Disk Access (needed for Trash/restricted locations)**
System Settings -> Privacy & Security -> Full Disk Access -> add Terminal

**3) Run**

```bash
mac-cleanup
```

Tip: Use Enter to preview, then y to proceed with deletion. Press ? to see key bindings.

- Update: `brew upgrade mac-cleanup-go` or `mac-cleanup update`.
- Uninstall: `brew uninstall mac-cleanup-go`.
- Debug: `mac-cleanup --debug` saves log to `~/.config/mac-cleanup-go/debug.log`.

List view:
