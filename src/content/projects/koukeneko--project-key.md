---
repo: "KoukeNeko/Project-Key"
name: "Project-Key"
description: "A cross-platform input method for macOS, Windows, and Linux (Fcitx5). It supports Zhuyin (Bopomofo), Pinyin, double Pinyin, Japanese input (Beta), mixed Chinese-English typing, and offline voice input. It selects characters based on the full-sentence context and flags words that may need correction. The iOS version is still in development and not yet available."
originalDescription: "適用於 macOS、Windows 與 Linux（Fcitx5）的跨平台輸入法，支援注音、拼音、雙拼、日文輸入（Beta）、中英混打與離線語音輸入。依整句上下文選字，並標示可能需要修正的字詞。iOS 版仍在開發中，尚無可用版本。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/KoukeNeko/Project-Key"
homepage: "https://koukeneko.github.io/Project-Key/"
language: "C++"
languages: ["C++"]
languagePcts: [68]
topics: ["bopomofo", "cpp", "fcitx5", "gnome-shell-extension", "ime", "input-method", "inputmethodkit", "linux", "macos", "mcbopomofo"]
stars: 142
forks: 17
openIssues: 3
closedIssues: 122
watchers: 0
contributors: 10
recentReleases: 10
createdAt: "2026-11-04T12:18:26Z"
lastCommitAt: "2027-01-01T10:42:40Z"
lastReleaseAt: "2026-12-31T19:44:28Z"
status: "newborn"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 99
undervaluedScore: 38
maintainers: ["KoukeNeko", "MaoliWolf"]
openGraphImageUrl: "https://opengraph.githubassets.com/c53f8b1523a9eb8f04d31b8fd70d1f5b646e659d171597bec9308fc06c0bb97a/KoukeNeko/Project-Key"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/doeshing"]
discussionCount: 3
---

5,700-sentence blind test with no mid-sentence candidate selection: Project Key 0.22.0 got <strong>92.6%</strong> of whole sentences fully correct (<strong>94.4%</strong> with preceding context), versus 74.9% for the built-in macOS Zhuyin input method. <a href="#選字正確率">Full results and test conditions</a>

## Installation

| Platform | Installation method |
| --- | --- |
| macOS 13 or later (Apple silicon) | Download the [`.pkg` installer][release], or run `brew install --cask koukeneko/tap/project-key` |
| Windows 10 1809 or later (x64／ARM64) | Download the [matching `setup.exe`][release], or use Scoop (see [below](#windows)) |
| Linux (Fcitx5) | Debian, Ubuntu, Fedora, openSUSE, Arch, Gentoo, and their derivatives can use the command below |

**The iOS version is still in development and not yet available.**
