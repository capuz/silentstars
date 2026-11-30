---
repo: "phishdestroy/TgWitness"
name: "TgWitness"
description: "Telegram chat exporter & backup tool: export chat history to HTML, JSON, and PDF, preserve observed edits and deletion notices, and share cryptographically signed archives. Self-hosted OSINT & digital forensics workspace."
readmeQualityOk: true
url: "https://github.com/phishdestroy/TgWitness"
homepage: "https://phishdestroy.github.io/TgWitness/"
language: "Python"
languages: ["Python"]
languagePcts: [68]
topics: ["telegram", "telegram-forensics", "chat-export", "evidence-preservation", "chain-of-custody", "deleted-messages", "digital-evidence", "evidence-collection", "rfc3161", "ediscovery"]
stars: 226
forks: 76
openIssues: 0
closedIssues: 0
watchers: 20
contributors: 1
recentReleases: 10
createdAt: "2026-10-29T20:06:18Z"
lastCommitAt: "2026-11-30T19:03:05Z"
lastReleaseAt: "2026-11-26T21:13:53Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 32
maintainers: ["phishdestroy", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1438904818/e9474581-1a5c-4c23-a597-222879a394ec"
---

## Install

Python is included. Run the same command again to update, then `tgwitness restart` to switch a running panel to the new version.

**Linux / macOS**

```sh
curl -fsSL https://get.destroy.tools/install.sh | bash
```

**Windows · PowerShell or CMD**

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "irm https://get.destroy.tools/install.ps1 | iex"
```

The installer checks package hashes and release signatures against its embedded key. Each signed build identifies its source revision.
[Verify before running](https://github.com/phishdestroy/TgWitness/blob/HEAD/docs/INSTALLATION.md#verify-before-running) · [Releases](https://github.com/phishdestroy/TgWitness/releases) · [Docker](https://github.com/phishdestroy/TgWitness/blob/HEAD/docs/DEPLOYMENT.md) · [Install from source](https://github.com/phishdestroy/TgWitness/blob/HEAD/docs/QUICKSTART.md)

**First run:** choose **Just download**, **Follow chats** or **Evidence for a case** → connect an account → choose chats. The panel shows the controls for that task. [Setup guide →](https://github.com/phishdestroy/TgWitness/blob/HEAD/docs/SETTINGS.md)

## Why TgWitness

Choose a task when you open the panel:
