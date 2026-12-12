---
repo: "KoukeNeko/Project-Key"
name: "Project-Key"
description: "Cross-platform Zhuyin (Bopomofo) and Pinyin input method (macOS, Windows, Linux Fcitx5, iOS): whole-sentence input, context-aware candidate selection, and optional offline voice input."
originalDescription: "跨平台注音與拼音輸入法（macOS、Windows、Linux Fcitx5、iOS）：整句輸入、依上下文選字，並支援選用離線語音輸入。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/KoukeNeko/Project-Key"
homepage: "https://koukeneko.github.io/Project-Key/"
language: "C++"
languages: ["C++"]
languagePcts: [61]
topics: ["bopomofo", "cpp", "fcitx5", "gnome-shell-extension", "ime", "input-method", "inputmethodkit", "ios", "linux", "macos"]
stars: 33
forks: 6
openIssues: 10
closedIssues: 18
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-11-04T12:18:26Z"
lastCommitAt: "2026-12-12T18:55:47Z"
lastReleaseAt: "2026-11-08T16:17:19Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 47
maintainers: ["KoukeNeko", "Nanako0129"]
openGraphImageUrl: "https://opengraph.githubassets.com/0ba09ccb67fb403299285da37e7915c7dff015394991681cb7ca64d305bf8d13/KoukeNeko/Project-Key"
---

Select candidates after whole-sentence input, and mark places where a selection may be wrong.
  macOS, Windows, Linux (Fcitx5) and iOS share the same composition engine.

  · <a href="#主要功能">Key Features</a>
  · <a href="#選字正確率">Candidate Accuracy</a>
  · <a href="#常用按鍵">Common Keys</a>
  · <a href="#更新與移除">Updating and Removing</a>
  · <a href="#從原始碼建置">Building from Source</a>
  · <a href="https://github.com/KoukeNeko/Project-Key/wiki"><strong>Wiki Documentation</strong></a>

## Installation

**macOS 13 or later, Apple silicon**

```sh
brew install --cask koukeneko/tap/project-key
```

**Windows 11, x64 or ARM64**

```sh
scoop bucket add koukeneko https://github.com/KoukeNeko/scoop-bucket
scoop install koukeneko/project-key
```

**Linux (Fcitx5): Debian, Ubuntu, Fedora, Arch and their derivatives**

```sh
curl -fsSL https://github.com/KoukeNeko/Project-Key/releases/latest/download/install.sh | sh
```

Run as a regular user without `sudo`. When administrator privileges are needed, it will request a password via `sudo` (terminal) or `pkexec` (no terminal). On GNOME, you must log out and back in for changes to take effect.
