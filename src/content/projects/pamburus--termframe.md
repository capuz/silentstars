---
repo: "pamburus/termframe"
name: "termframe"
description: "📸 Turn terminal output into SVG or PNG screenshots and animated SVGs"
readmeQualityOk: true
url: "https://github.com/pamburus/termframe"
homepage: "https://pamburus.github.io/termframe/"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
topics: ["cli", "screen-capture", "screenshot", "svg", "terminal", "animated-svg", "asciinema", "png", "rust", "terminal-emulator"]
stars: 148
forks: 4
openIssues: 45
closedIssues: 114
watchers: 2
contributors: 7
recentReleases: 0
createdAt: "2025-03-06T23:06:50Z"
lastCommitAt: "2026-12-26T20:36:04Z"
lastReleaseAt: "2025-04-05T10:22:41Z"
status: "thriving"
tags: ["funded"]
healthScore: 94
undervaluedScore: 43
maintainers: ["pamburus", "renovate[bot]", "missionis[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d40dd62233077487299cd98f5998750a8aebf477a36ad48a08444eadfd8c11e0/pamburus/termframe"
fundingLinks: ["KO_FI:https://ko-fi.com/pamburus"]
discussionCount: 3
---

# 

[Install](#installation) · [Take a screenshot](#screenshots) · [Animate](#animated-recordings) · [Customize](#appearance) · [Guide](https://pamburus.github.io/termframe/) · [Theme gallery](https://pamburus.github.io/termframe/themes/)

## Installation

**macOS** · Homebrew

```sh
brew install termframe
```

**Linux** · Download the [latest release][release] for x86-64 or ARM64. The commands below target x86-64.

```sh
url=https://github.com/pamburus/termframe/releases/latest/download
curl -fsSL "$url/termframe-linux-x86_64-musl.tar.gz" | tar xz termframe
sudo install -m 755 termframe /usr/local/bin/
```

**Windows** · Scoop

```powershell
scoop bucket add pamburus https://github.com/pamburus/scoop-bucket.git
scoop install termframe
```

[All installation options](https://pamburus.github.io/termframe/install.html) · [Linux ARM64](https://pamburus.github.io/termframe/install.html#arm64) · [Cargo](https://pamburus.github.io/termframe/install.html#build-from-source)

## Screenshots

**Run a command** and include the prompt and syntax-highlighted command in the image.

```sh
termframe --show-command -o status.svg -- git status --short
```
