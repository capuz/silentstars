---
repo: "Benflex1/VI-Launcher"
name: "VI-Launcher"
description: "Independent Linux launcher and runtime manager for Xbox Series compatibility runtimes. Import-first, privacy-safe, no bundled game files or runtime binaries."
readmeQualityOk: true
url: "https://github.com/Benflex1/VI-Launcher"
homepage: "https://github.com/Benflex1/VI-Launcher/releases"
language: "Rust"
languages: ["Rust"]
languagePcts: [74]
topics: ["gaming", "gta", "launcher", "linux", "rust", "tauri", "appimage", "arch-linux", "compatibility", "game-launcher"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-12-09T17:10:07Z"
lastCommitAt: "2026-12-12T18:17:36Z"
lastReleaseAt: "2026-12-12T18:44:21Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 82
undervaluedScore: 58
maintainers: ["Benflex1"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1490209194/41f52961-fa5e-4a77-9143-c4f9672a68a7"
discussionCount: 0
---

## Screenshots

## Why VI Launcher

- **Import-first by design.** Point the launcher at an existing runtime folder. Supported reviewed layouts are recognised automatically from the folder or its installation root; other builds use a `vi-runtime.json` descriptor. Importing does not move or execute its files, and nothing is bundled or redistributed.
- **Isolation per runtime.** Multiple installations can coexist with separate graphics settings and save profiles.
- **Supervised sessions.** Live FPS, frame time, memory and GPU telemetry; graceful Stop; an optional memory watchdog; optional screen-awake and performance-profile holds.
- **Save safety.** A backup is taken before play, restore is atomic and keeps a pre-restore copy, and saves can be migrated additively into an isolated profile.
- **Privacy by default.** No telemetry. Diagnostic reports are generated only on request and redact local paths, usernames, hostnames and sensitive configuration. The only network request the launcher makes by itself is the optional, off-by-default launcher update check, which reads the public release list of this repository and sends no identifiers.
