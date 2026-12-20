---
repo: "1ay1/rockbottom"
name: "rockbottom"
description: "rockbottom (rb) — a Linux system monitor that actually reads the numbers for you and tells you what's wrong. Replaces htop, btop, top, nvtop."
readmeQualityOk: true
url: "https://github.com/1ay1/rockbottom"
homepage: "https://1ay1.github.io/rockbottom/"
language: "C++"
languages: ["C++"]
languagePcts: [97]
topics: ["btop", "cli", "cpp", "htop", "htop-alternative", "linux", "macos", "nvtop", "resource-monitor", "system-monitor"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 11
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-10T10:24:14Z"
lastCommitAt: "2026-12-20T09:34:08Z"
lastReleaseAt: "2026-08-11T01:09:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 64
maintainers: ["1ay1", "sail3r"]
openGraphImageUrl: "https://opengraph.githubassets.com/d1cb17735519827087f0b5ce0fca9479f012048e78e77b4067b17bdfb8b89adc/1ay1/rockbottom"
---

# rockbottom

**A terminal system monitor that reads the numbers for you.** One sentence at
the top says whether your computer is fine and, if it isn't, which process is to
blame. Linux, macOS and Windows, one binary, MIT.

[Website](https://1ay1.github.io/rockbottom/) ·
[Releases](https://github.com/1ay1/rockbottom/releases) ·
[Issues](https://github.com/1ay1/rockbottom/issues)

## Install

```sh
curl -fsSL https://raw.githubusercontent.com/1ay1/rockbottom/master/install.sh | sh
rb
```

The installer downloads the release for your machine, checks its SHA-256, puts
`rb` in `~/.local/bin` and adds that directory to the startup files for Bash,
zsh, fish and login `sh`. Open a new terminal and run `rb`.

On **Windows** (10 or newer), in PowerShell:

```powershell
irm https://github.com/1ay1/rockbottom/releases/latest/download/install.ps1 | iex
rb
```

It verifies the SHA-256 the same way, installs `rb.exe` to
`%LOCALAPPDATA%\Programs\rockbottom` and adds that directory to your user Path
(no administrator rights needed).
