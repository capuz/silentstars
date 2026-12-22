---
repo: "electr1fy0/sorta"
name: "sorta"
description: "Config based File organizer CLI tool"
readmeQualityOk: true
url: "https://github.com/electr1fy0/sorta"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["automation", "cli", "fileorganizer", "go", "golang", "terminal", "deduplication", "files", "filesystem"]
stars: 8
forks: 0
openIssues: 4
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-08-03T14:05:27Z"
lastCommitAt: "2026-12-22T10:34:15Z"
lastReleaseAt: "2025-12-23T14:43:50Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 65
undervaluedScore: 56
maintainers: ["electr1fy0"]
openGraphImageUrl: "https://opengraph.githubassets.com/45ee535273fbf3b87f07a53eb901bd8f8ca2b9fb4476cf5fbc4d90c3ea460fd8/electr1fy0/sorta"
---

# Sorta

Sorta tidies a folder. It puts files in the right place by simple rules, sets aside duplicates and
cleans up file names. You see every change first, and you can undo it.

It is a desktop app for macOS, Windows and Linux, and a `sorta` command for terminals, scripts and
AI agents. The app comes with the command.

## Install

macOS and Linux:

```bash
curl -fsSL https://raw.githubusercontent.com/electr1fy0/sorta/main/install.sh | sh
```

Windows, in PowerShell:

```powershell
irm https://raw.githubusercontent.com/electr1fy0/sorta/main/install.ps1 | iex
```

This installs the app and the `sorta` command, for your user only. Run it again to update.

[Releases](https://github.com/electr1fy0/sorta/releases) has the same app as a `.dmg`, a Windows setup
program, a `.deb` and an `.AppImage`. macOS blocks a copy downloaded in a browser the first time,
because it isn't signed with an Apple certificate. Allow it under System Settings > Privacy &
Security. To add the command from the `.dmg`, setup program or `.AppImage`, open Settings in Sorta and
choose **Install**.

To get only the command, download the `sorta_…` archive for your system, or build it:
