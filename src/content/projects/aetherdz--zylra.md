---
repo: "Aetherdz/zylra"
name: "zylra"
description: "Free, open-source download manager for Linux, Windows and macOS — multi-connection engine, video downloads, browser extension, crash-safe resume."
readmeQualityOk: true
url: "https://github.com/Aetherdz/zylra"
homepage: "https://zylra.aether-dz.cv/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [43, 32]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-01T23:21:31Z"
lastCommitAt: "2026-12-27T15:40:53Z"
lastReleaseAt: "2026-12-17T20:14:22Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 56
maintainers: ["Aetherdz"]
openGraphImageUrl: "https://opengraph.githubassets.com/7d655fb6398577af85dc9a852c52c9ee5d139cc28a9ebcbb2bdb95440c1f3fb7/Aetherdz/zylra"
---

Segmented Rust engine · native <code>yt-dlp</code> · one SQLite queue.

**The short version.** Zylra reads the link first: direct files go to a Rust engine that splits
them across 1–16 HTTP Range connections — it starts at four and adds one every 150 ms up to the
count you set — and media pages go to a native `yt-dlp` pipeline. Both report into one SQLite
queue, with searchable history, a built-in player and archive tools beside it. Tauri 2 + React 19
on the system webview: no Electron runtime, no account, no telemetry, MIT licensed. A separate
`zylra-cli` drives the same queue from a terminal:
`curl -fsSL https://zylra.aether-dz.cv/cli/install.sh | bash` on Linux and macOS, or
`irm https://zylra.aether-dz.cv/cli/install.ps1 | iex` in Windows PowerShell ([details](#cli)).
