---
repo: "luizhcastro/mac-stats"
name: "mac-stats"
description: "A native macOS menu bar app for real-time monitoring of system stats."
readmeQualityOk: true
url: "https://github.com/luizhcastro/mac-stats"
homepage: "https://macstats.luizcastro.dev"
language: "Swift"
languages: ["Swift", "TypeScript"]
languagePcts: [62, 32]
topics: ["mac", "macos", "macos-app", "free", "menu-bar", "menubar", "open-source", "swift", "swiftui", "system-monitor"]
stars: 30
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-04-24T17:26:32Z"
lastCommitAt: "2026-12-22T12:59:19Z"
lastReleaseAt: "2026-10-11T15:45:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 53
maintainers: ["luizhcastro", "igorfelipeduca"]
openGraphImageUrl: "https://opengraph.githubassets.com/8153897f6f6d6da750e241d1a21425621b3ad39f93ab7ef2b42fae9060ca01d6/luizhcastro/mac-stats"
---

---

## Why

Activity Monitor is heavy and buried in `/Applications/Utilities`; iStat Menus is great but paid. MacStats sits in the middle: CPU, RAM, disk, network, battery and the top processes at a glance, straight from the menu bar.

## What it does

- **Menu bar** — pick any of CPU %, temperature, RAM, disk I/O, network rate and, on Macs without a battery, the watts drawn from the outlet. Each one is its own status item, so macOS hides them one by one when the bar gets crowded. Prefer a clean bar? Turn on the plain app icon and drop every metric.
- **Dropdown** — live readouts per domain plus the top processes by CPU / RAM / Disk / Network / Energy. Clicking an icon opens the list already on that metric's tab. Choose which icons open it and which sections it shows.
- **Main window** — Overview, CPU, GPU, Memory, Disk, Network, Battery, Temperature, Fans and a filterable process table, each chart with a `1m / 1h / 24h` switcher.
- **Energy history** — on Macs without a battery, kWh drawn from the outlet per day for the last 30 days, and whether that is a lot. It starts recording when you install it; the days stay on your Mac.
