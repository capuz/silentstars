---
repo: "AtomUICommunity/TermFold"
name: "TermFold"
description: "another terminal"
readmeQualityOk: true
url: "https://github.com/AtomUICommunity/TermFold"
language: "C#"
languages: ["C#"]
languagePcts: [95]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-10T02:32:01Z"
lastCommitAt: "2026-12-16T09:06:53Z"
lastReleaseAt: "2026-12-12T05:10:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 53
maintainers: ["Barryyue"]
openGraphImageUrl: "https://opengraph.githubassets.com/545cec0dd2f901fa534b66a9a9463d63bf6696c58f445835772fc8265e93d455/AtomUICommunity/TermFold"
---

# TermFold

**A cross-platform, multi-agent terminal workspace where every pane is an isolated persistent session.**

Part of the [AtomUICommunity](https://github.com/AtomUICommunity) ecosystem · Built with **.NET 10**, **Avalonia 12**, **AtomUI 6.3.3** (Ant Design tokens, zero FluentTheme), and an isolated PTY session host.

**[English](#english) · [简体中文](#简体中文)**

---

## English

### Overview

**TermFold** is a desktop terminal workspace engineered for parallel shell workflows and AI coding agents. Unlike traditional tab-only terminals, TermFold decouples the UI from live PTY processes via a persistent background host (`TermFold.SessionHost`), tracks per-pane shell/agent state through standard OSC escape sequences, and exposes a scriptable CLI control plane (`termfold`) for automation without screen-scraping.
