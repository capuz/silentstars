---
repo: "almodhfer/alef-term"
name: "alef-term"
description: "Alef: an Arabic-first terminal. Arabic terminal emulator for macOS and Linux with RTL, BiDi, Arabic shaping, ligatures and mixed English/Arabic text support."
readmeQualityOk: true
url: "https://github.com/almodhfer/alef-term"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["arabic", "bidi", "rtl", "rust", "terminal", "terminal-emulator"]
stars: 30
forks: 3
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 4
recentReleases: 7
createdAt: "2026-10-10T13:50:48Z"
lastCommitAt: "2026-12-29T17:51:14Z"
lastReleaseAt: "2026-12-28T11:33:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 48
maintainers: ["almodhfer", "jahfaliabdulrahman-dev", "Jazzmedo"]
openGraphImageUrl: "https://opengraph.githubassets.com/30b4d4d8aabdc05c6a72506ed95b8e6d44b36c7e71c2af51c3fe028cb1e3536a/almodhfer/alef-term"
---

**Alef** (ألف, the first letter of the Arabic alphabet) is a terminal emulator
written in Rust and built for Arabic first. Letters join, vowel marks sit on the
letters they belong to, and sentences run right to left with the English in
them still reading left to right. `vim`, `htop` and `git log --graph` keep
every column where they put it.

## The problem

A terminal is a grid of fixed cells, and Arabic needs the opposite. Its letters
change shape with their neighbours, some pairs fuse into one, vowel marks take
no width at all, and the line runs from the right. Stamp one letter into each
cell and this is what comes out:

*The same bytes in Alacritty 0.16.1 (left) and in Alef (right), with the same
font, size, line height and colours.*

## Install

**macOS (Apple Silicon)**

```sh
brew install --cask almodhfer/tap/alef-term
```

This installs `Alef.app` and puts `alef-term` on the PATH.

**Linux (x86-64 and aarch64).** Download the package for your architecture from
the [releases page](https://github.com/almodhfer/alef-term/releases).

Debian or Ubuntu (`amd64` or `arm64`):

```sh
sudo apt install ./alef-term_<version>-1_amd64.deb   # -1_arm64.deb on aarch64
```
