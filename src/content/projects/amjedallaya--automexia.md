---
repo: "AmjedAllaya/automexia"
name: "automexia"
description: "The Windows and WSL terminal that makes command output readable. Free and open source, also for Linux and macOS."
readmeQualityOk: true
url: "https://github.com/AmjedAllaya/automexia"
language: "Rust"
languages: ["Rust"]
languagePcts: [80]
topics: ["linux", "macos", "rust", "terminal", "terminal-emulator", "windows", "wsl"]
stars: 9
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-08-11T18:25:54Z"
lastCommitAt: "2027-01-01T10:58:51Z"
lastReleaseAt: "2026-12-27T18:36:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 60
maintainers: ["AmjedAllaya", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f39bf7bb3fe40bb10a91028dbdea17f8d754e7fea37d35d46ef395b00512fff/AmjedAllaya/automexia"
---

Free, open source and cross-platform: Windows, Linux and macOS. Currently in alpha.

## The same output, easier to read

Automexia looks at the shape of ordinary command output and styles it. Tables get
headers and rows you can follow, failures stand out in red and waiting states in
amber. You keep your shell and your tools, there is nothing to set up, and copying
still gives you the original text.

## Get Automexia

On Linux or macOS:

```sh
curl -fsSL https://raw.githubusercontent.com/AmjedAllaya/automexia/main/packaging/install/install.sh | sh
```

On Windows, in PowerShell:

```powershell
irm https://raw.githubusercontent.com/AmjedAllaya/automexia/main/packaging/install/install.ps1 | iex
```

The installer takes the newest release for your computer and checks the download
against that release's checksums, plus their signature when
[minisign](https://jedisct1.github.io/minisign/) is installed.
[Install a release](https://github.com/AmjedAllaya/automexia/blob/HEAD/docs/INSTALLATION.md#install-a-release) lists the options,
including how to remove it.

Or download a package yourself from
**[Releases](https://github.com/AmjedAllaya/automexia/releases)**:
