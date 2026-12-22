---
repo: "Harshul1484/out-of-windows"
name: "out-of-windows"
description: "Terminal-first Windows maintenance toolkit: safe cleanup, complete app uninstall, disk analyzer, developer-artifact purge, installer cleanup, diagnostics and a live status dashboard. Every deletion can be previewed and is verified before it happens."
readmeQualityOk: true
url: "https://github.com/Harshul1484/out-of-windows"
language: "Go"
languages: ["Go"]
languagePcts: [94]
topics: ["bubbletea", "cleaner", "cli", "developer-tools", "disk-cleanup", "disk-usage", "go", "system-maintenance", "tui", "uninstaller"]
stars: 27
forks: 1
openIssues: 5
closedIssues: 20
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-10-01T18:07:18Z"
lastCommitAt: "2026-12-22T12:58:47Z"
lastReleaseAt: "2026-12-17T12:35:18Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 88
undervaluedScore: 44
maintainers: ["Harshul1484", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1400519519/d768811a-b997-46c6-9ec2-fbf39b94665c"
discussionCount: 1
---

Clean caches and temp files, uninstall apps completely, see what fills your disk, and check
  your system's health — with every deletion previewed, confirmed and verified.

```powershell
irm https://raw.githubusercontent.com/Harshul1484/out-of-windows/main/scripts/install.ps1 | iex
```

---

## What it does

`oow` is one small, self-contained `.exe`. It finds what is using your machine, removes what is
known to be safe to remove, and explains every step. It never asks for administrator rights as
a whole, and it never changes anything you did not confirm.
