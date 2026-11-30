---
repo: "KoukeNeko/Project-Key"
name: "Project-Key"
description: "Zhuyin (Bopomofo) input method for macOS, Windows, Linux (Fcitx5) and iOS: type a whole sentence, then pick words ranked by context."
originalDescription: "Zhuyin (Bopomofo) input method for macOS, Windows, Linux (Fcitx5) and iOS: type a whole sentence, then pick words ranked by context."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/KoukeNeko/Project-Key"
homepage: "https://koukeneko.github.io/Project-Key/"
language: "C++"
languages: ["C++"]
languagePcts: [63]
topics: ["bopomofo", "cpp", "fcitx5", "gnome-shell-extension", "ime", "input-method", "inputmethodkit", "ios", "linux", "macos"]
stars: 9
forks: 2
openIssues: 2
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-04T12:18:26Z"
lastCommitAt: "2026-11-30T14:12:29Z"
lastReleaseAt: "2026-11-08T16:17:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 58
maintainers: ["KoukeNeko", "elvisdragonmao"]
openGraphImageUrl: "https://opengraph.githubassets.com/692c072b2c3dbd1f37a1ec50856c4ceb460d30a4db9b84182f51fc8d59077854/KoukeNeko/Project-Key"
---

Type a whole sentence, then select the words together, and mark places where a wrong word may have been chosen.
  Shares the same composition engine across macOS, Windows, Linux (Fcitx5), and iOS.

  · <a href="#功能">Features</a>
  · <a href="#常用按鍵">Common keys</a>
  · <a href="#更新與移除">Updating and removing</a>
  · <a href="#相容性">Compatibility</a>
  · <a href="#從原始碼建置">Building from source</a>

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

Run as a regular user, without `sudo`. When administrator privileges are needed, the installer asks for a password via `sudo` (terminal) or `pkexec` (no terminal). The installer installs the required packages, sets Fcitx5 as the input method framework, and enables Project Key. On GNOME, log out and log back in for the change to take effect.
