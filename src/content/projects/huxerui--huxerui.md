---
repo: "HuxerUI/HuxerUI"
name: "HuxerUI"
description: "A modern C++20 cross-platform declarative UI framework with shared state, layout, rendering, and native platform backends."
readmeQualityOk: true
url: "https://github.com/HuxerUI/HuxerUI"
homepage: "http://huxerui.org"
language: "C++"
languages: ["C++"]
languagePcts: [82]
topics: ["ai-native", "automation", "cpp", "cross-platform", "high-performance", "ui-framework", "ui-testing", "huxerui", "hui", "cpp-gui"]
stars: 42
forks: 10
openIssues: 6
closedIssues: 122
watchers: 3
contributors: 10
recentReleases: 3
createdAt: "2026-07-28T06:57:04Z"
lastCommitAt: "2026-12-10T18:46:29Z"
lastReleaseAt: "2026-11-24T08:06:55Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 48
maintainers: ["FinalScave", "FarnaHerry", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9de0fffcc1c7f2074f71bf4f09c96ea1c098d9987f34ecbb95bcacebfcabfdf8/HuxerUI/HuxerUI"
discussionCount: 2
---

HuxerUI is a declarative, cross-platform UI framework for C++20. The name *Huxer* combines **H** for *Human*, **UX** for *User Experience*, and **-er** for the person who creates that experience.

## Quick Start

This quick start targets HuxerUI **0.6.0**. The installers select the latest published SDK.

### Install the SDK

**Windows PowerShell**

```powershell
irm https://github.com/HuxerUI/HuxerUI/releases/latest/download/install.ps1 | iex
```

**macOS, Linux, or ARM64 Termux**

```bash
curl -fsSL https://github.com/HuxerUI/HuxerUI/releases/latest/download/install.sh | sh
```

On desktop computers, `xlings install huxerui -y` installs the SDK through [xlings](https://github.com/d2learn/xlings).

For toolchain requirements and SDK version selection, see [Installation](https://github.com/HuxerUI/HuxerUI/blob/HEAD/docs/guide/installation.md).

### Run an application

Open a new terminal to create an application. Replace `windows` with a target you can build and run from your development machine.

```bash
huxerui create app hello_huxer
cd hello_huxer
huxerui doctor
huxerui run windows
```
