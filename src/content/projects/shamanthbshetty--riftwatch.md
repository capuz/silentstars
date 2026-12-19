---
repo: "shamanthbshetty/riftwatch"
name: "riftwatch"
description: "RiftWatch — free open-source anime and movie streaming desktop app for Windows. Watch anime sub or dub, movies and TV, offline downloads, watchlists and airing schedules."
readmeQualityOk: true
url: "https://github.com/shamanthbshetty/riftwatch"
homepage: "https://shamanthbshetty.github.io/riftwatch/"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [51, 46]
topics: ["anime", "axum", "nextjs", "react", "rust", "typescript", "anime-downloader", "anime-streaming", "desktop-app", "movie-streaming"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-13T13:22:16Z"
lastCommitAt: "2026-12-19T16:49:59Z"
lastReleaseAt: "2026-12-12T13:21:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 58
maintainers: ["shamanthbshetty"]
openGraphImageUrl: "https://opengraph.githubassets.com/87f9e7d076429a0ac9fc14d34877d65e501bd78725f553c8317906026ee82b0b/shamanthbshetty/riftwatch"
---

# RiftWatch

**RiftWatch is a free, open-source anime and movie streaming desktop app for Windows, macOS and Linux.** Stream anime series, anime movies, live-action films and TV shows in sub or dub, follow a weekly airing schedule, track what you watch and save episodes for offline viewing — with no account, subscription or ads.

Website: [shamanthbshetty.github.io/riftwatch](https://shamanthbshetty.github.io/riftwatch/) · [Download an installer](https://github.com/shamanthbshetty/riftwatch/releases/latest)

| Platform | Installer |
| --- | --- |
| Windows x64 | `RiftWatch-<version>-windows-x64-setup.exe` (NSIS) |
| macOS Intel | `RiftWatch-<version>-macos-x64.dmg` |
| macOS Apple Silicon | `RiftWatch-<version>-macos-arm64.dmg` |
| Linux x64 | `RiftWatch-<version>-linux-x64.AppImage` |

Each installer ships with a `.sig` signature next to it, plus a `latest.json`
update feed. No `.msi`, `.deb` or `.rpm` packages are published.

macOS builds are unsigned until Apple Developer credentials are configured in the release environment. If Gatekeeper blocks the app, move it to Applications and clear the quarantine flag:

```bash
xattr -cr /Applications/RiftWatch.app
```
