---
repo: "juninmd/canto-widget"
name: "canto-widget"
description: "Corner widget desktop app (Tauri + React) with an encrypted vault and zero-knowledge sync to Google Drive."
readmeQualityOk: true
url: "https://github.com/juninmd/canto-widget"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [66, 33]
topics: ["desktop-app", "encrypted-vault", "google-drive", "react", "sync", "tailwindcss", "tauri", "zero-knowledge"]
stars: 6
forks: 1
openIssues: 2
closedIssues: 12
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-09-09T03:02:39Z"
lastCommitAt: "2026-12-29T00:16:37Z"
lastReleaseAt: "2026-09-23T19:12:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 54
maintainers: ["juninmd", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/14a1f12b3abfeb78f3535817b67fe8784acd5ce7a5bc565c01dc84e779be065e/juninmd/canto-widget"
---

**[Install](#%EF%B8%8F-install)** · **[Features](#-features)** · **[Skins](#-seven-skins)** · **[Security](#-security-at-a-glance)** · **[Documentation](#-documentation)**

> **Tasks with reminders, notes, clipboard history, your agenda with meeting alerts and your GitHub PRs, in one small
> window pinned to the corner of the screen.** `Ctrl+Alt+C` shows it and hides it. Everything stays encrypted on your
> machine, with no account and no server.

## ✨ Why Canto

If you live between meetings, PRs and small pending items, you end up with five apps open. Canto puts them in one place.

🔒 **Encrypted by default.** Argon2id + AES-256-GCM behind a master password. The key only exists in RAM.

🏠 **Your data stays with you.** No telemetry, no server, no account. A backup is a single encrypted `.canto` file.

⏰ **You don't miss it.** One minute before a meeting, and at reminder time, the widget pops up, plays a sound and sends
a notification you can snooze.

🪶 **Light.** Tauri v2 (Rust and the system webview) instead of Electron: the Windows installer of v0.145.0 is 9.7 MB.
[Measured numbers](https://github.com/juninmd/canto-widget/blob/HEAD/docs/benchmark.md#footprint-medido).
