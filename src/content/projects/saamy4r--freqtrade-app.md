---
repo: "saamy4r/Freqtrade_app"
name: "Freqtrade_app"
description: "Freqtrade bot monitor - view trades, profit charts, and live stats from your phone or desktop."
readmeQualityOk: true
url: "https://github.com/saamy4r/Freqtrade_app"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
stars: 15
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2025-10-17T11:23:41Z"
lastCommitAt: "2026-12-10T15:51:43Z"
lastReleaseAt: "2026-12-05T08:16:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 84
undervaluedScore: 70
maintainers: ["saamy4r"]
openGraphImageUrl: "https://opengraph.githubassets.com/92e5ba529489db149ad0131d7ee07bea6614b391191449cc8f692d65af82728e/saamy4r/Freqtrade_app"
---

# Freqtrade Visualizer

Monitor your [Freqtrade](https://www.freqtrade.io/) bots from your phone or desktop.
Open trades, closed trades, cumulative profit, price charts with your own entries
and exits drawn on them, and the bot's log — for as many bots as you run.

Written in Rust. Version 2 is a complete rewrite of the original Flutter app.

| | Android | Linux |
|---|---|---|
| **v2 (Rust)** | **5.7 MB** | **3.3 MB** |
| v1 (Flutter) | 50 MB | 19 MB |

## Download

| Platform | |
|---|---|
| Android (arm64) | [](https://github.com/saamy4r/Freqtrade_app/releases/latest) |
| Linux (x86-64) | [](https://github.com/saamy4r/Freqtrade_app/releases/latest) |

**Android** — enable *Install from unknown sources*, then open the APK.

**Linux** — extract and run:

```bash
tar -xzf freqtrade-visualizer-v2.3.1-linux-x64.tar.gz
./freqtrade-visualizer/freqtrade
```

Or install it properly for your user — a launcher entry and icon, no root,
nothing outside `~/.local`:

```bash
scripts/install-linux.sh freqtrade-visualizer-v2.3.1-linux-x64.tar.gz
scripts/install-linux.sh --uninstall     # leaves your bots and trades alone
```
