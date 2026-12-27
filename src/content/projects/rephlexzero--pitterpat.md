---
repo: "RephlexZero/pitterpat"
name: "pitterpat"
description: "A small animal that trots after your cursor. Rust, for Windows, Mac and Linux."
readmeQualityOk: true
url: "https://github.com/RephlexZero/pitterpat"
homepage: "https://rephlexzero.github.io/pitterpat/"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 12
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-12-26T23:38:06Z"
lastCommitAt: "2026-12-27T16:44:04Z"
lastReleaseAt: "2026-12-27T15:00:38Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 55
maintainers: ["RephlexZero", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c4c7dd057e4ff5e70d4d8825ce98e4f38d5db713b7a55fef49bf2bb60709d2a1/RephlexZero/pitterpat"
---

# Pitterpat

A small animal that trots after your cursor. It naps when you stop, plays when you wander off, hides when you watch something full screen, and lives in your tray. Free and open source, for Windows, Mac and Linux.

**[Try it in your browser](https://rephlexzero.github.io/pitterpat/)**

## Install

Windows, in PowerShell:

```powershell
irm https://rephlexzero.github.io/pitterpat/install.ps1 | iex
```

Mac and Linux, in a terminal:

```sh
curl -fsSL https://rephlexzero.github.io/pitterpat/install.sh | sh
```

Both need no administrator rights, check the download against its checksum, and put one small program in your own folder. You can also take a file from the [latest release](https://github.com/RephlexZero/pitterpat/releases/latest).

Pitterpat looks for a new version when it starts and once an hour. When there is one it asks, and one click installs it. "Check for updates" in the tray menu turns that off.

To remove it:

```sh
curl -fsSL https://rephlexzero.github.io/pitterpat/install.sh | sh -s uninstall
```

```powershell
$env:PITTERPAT_ACTION = 'uninstall'; irm https://rephlexzero.github.io/pitterpat/install.ps1 | iex
```
