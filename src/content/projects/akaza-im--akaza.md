---
repo: "akaza-im/akaza"
name: "akaza"
description: "Akaza, a Japanese IME for IBus/Linux implemented in Rust using statistical kana-kanji conversion"
originalDescription: "Rust で実装した統計的かな漢字変換による IBus/Linux 向け日本語 IME「Akaza」"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/akaza-im/akaza"
homepage: "https://akaza-im.github.io/akaza/"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
topics: ["ibus", "nlp", "ime", "rust"]
stars: 267
forks: 12
openIssues: 18
closedIssues: 95
watchers: 5
contributors: 7
recentReleases: 0
createdAt: "2020-09-02T22:52:23Z"
lastCommitAt: "2026-12-23T10:44:29Z"
lastReleaseAt: "2026-02-25T14:37:14Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero"]
healthScore: 97
undervaluedScore: 40
maintainers: ["claude", "tokuhirom", "akaza-tagpr[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/917deb5ea56b0a3c1ebdb9e5dd20eb2da4b4a83212e7c9b2e99651f50b3f3b60/akaza-im/akaza"
discussionCount: 16
---

# Akaza (ibus-akaza)

Yet another kana-kanji-converter on IBus, written in Rust.

A Japanese IME for Linux (IBus) based on statistical kana-kanji conversion.
From the conversion engine to the configuration tool, it is written entirely in Rust.

We distribute .deb packages for Ubuntu 22.04 and later. See [Installation](#install-方法) for installation instructions.
Changes are summarized in the [release notes](https://github.com/akaza-im/akaza/releases), and future plans are in the [roadmap](https://akaza-im.github.io/akaza/roadmap.html).

## Related Projects

* [mac-akaza](https://github.com/akaza-im/mac-akaza) - macOS version
* [akaza-ime](https://github.com/akaza-im/akaza-ime) - Windows version
* [jawiki-kana-kanji-dict](https://github.com/tokuhirom/jawiki-kana-kanji-dict) - Wikipedia-based SKK dictionary

## Motivation

I started building this because I thought it would be interesting to have a kana-kanji converter that is easy to tinker with and has **somewhat** usable UI.
“Easy to tinker with” essentially means hackable.

The goal is a free kana-kanji conversion engine that lets you generate the model data yourself and does not depend on any specific company.
