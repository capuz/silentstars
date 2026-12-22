---
repo: "CatMoeCircle/tdeeeg"
name: "tdeeeg"
description: "🦀A third-party Telegram desktop client built with Rust and egui — a fresh take on desktop messaging."
originalDescription: "🦀A third-party Telegram desktop client built with Rust and egui — a fresh take on desktop messaging."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/CatMoeCircle/tdeeeg"
homepage: "https://t.me/CatMoeCircle"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["telegram", "tdlib", "telegramclient", "egui", "egui-app", "rust"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2025-12-25T09:50:55Z"
lastCommitAt: "2026-12-22T12:55:17Z"
lastReleaseAt: "2026-10-04T09:33:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 77
maintainers: ["xiaoqvan", "fengyegf"]
openGraphImageUrl: "https://opengraph.githubassets.com/6181c235e38ed481c38e0016bdde4cdadfab656ec1ac2c76f0ef98d3ccd90ef3/CatMoeCircle/tdeeeg"
---

> ⚠️ **This project is in active development.** Most core features have landed, but the project is still being polished, and some parts may be unstable or display differently than expected. Feel free to try it out and submit Issues.

tdeeeg is a third-party Telegram desktop client written in **Rust** with [egui](https://github.com/emilk/egui). The interface is drawn directly by eframe / egui, and the Telegram protocol is provided by [TDLib](https://core.telegram.org/tdlib). Beyond the official client, it aims to offer a different interface and interaction experience. The project was developed entirely with AI agent tools.

## Platform Notes

### Windows

The primary development and verification platform. It has a native borderless window, Win11 title bar buttons, and four-edge resizing (by taking over `WM_NCHITTEST`), along with Win10/11 Mica / Acrylic materials. Native dependencies are loaded dynamically, and the installed layout is fixed as `exe + bin/`.
