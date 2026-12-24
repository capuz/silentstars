---
repo: "AtomUICommunity/TermFold"
name: "TermFold"
description: "another terminal"
readmeQualityOk: true
url: "https://github.com/AtomUICommunity/TermFold"
language: "C#"
languages: ["C#"]
languagePcts: [94]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-10T02:32:01Z"
lastCommitAt: "2026-12-24T10:49:53Z"
lastReleaseAt: "2026-12-12T05:10:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 52
maintainers: ["Barryyue"]
openGraphImageUrl: "https://opengraph.githubassets.com/13739dc9c9ea545cd6b03c508a69145089d84c00d0fa0fe2328b08a4314e37bf/AtomUICommunity/TermFold"
---

# TermFold

**A cross-platform, multi-agent terminal workspace where every pane is an isolated persistent session.**

Part of the [AtomUICommunity](https://github.com/AtomUICommunity) ecosystem · Built with **.NET 10**, **Avalonia 12**, **AtomUI 6.4** (Ant Design tokens, zero FluentTheme), and an isolated PTY session host.

**[English](#english) · [简体中文](#简体中文)**

---

## English

### Overview

**TermFold** is a desktop terminal workspace engineered for parallel shell workflows and AI coding agents. Unlike traditional tab-only terminals, TermFold decouples the UI from live PTY processes via a persistent background host (`TermFold.SessionHost`), tracks per-pane shell/agent state through standard OSC escape sequences, and exposes a scriptable CLI control plane (`termfold`) for automation without screen-scraping.
