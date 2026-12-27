---
repo: "lyinet/lumen-finder"
name: "lumen-finder"
description: "Find any file on your Mac in milliseconds. Rust + Tauri. Files scattered everywhere, all brought back at once."
originalDescription: "Find any file on your Mac in milliseconds. Rust + Tauri. 散落各处的文件，一次全部找回来。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/lyinet/lumen-finder"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [63, 27]
topics: ["desktop-app", "file-search", "fts5", "macos", "pinyin", "rust", "spotlight-alternative", "sqlite", "tauri"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-14T21:30:06Z"
lastCommitAt: "2026-12-27T10:37:56Z"
lastReleaseAt: "2026-11-22T05:39:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 76
undervaluedScore: 59
maintainers: ["ci"]
openGraphImageUrl: "https://opengraph.githubassets.com/d0b301fd611d26570740ed5a734d624d1ab1a6f95c4cb16867999d9f821e784e/lyinet/lumen-finder"
---

Lumen is a macOS file finder for the files you create, download and keep. It indexes names, folders and supported document text on your Mac, then lets you search from a small keyboard-first panel or the full app. Chinese names also work with pinyin and initials.

## Release status

This repository currently reports version `0.9.2`. The v0.9.2 changes in [CHANGELOG.md](https://github.com/lyinet/lumen-finder/blob/HEAD/CHANGELOG.md) are being prepared as unreleased work.

- The current v0.9.2 slice has Linux isolation evidence for the search engine. Final verification on a real macOS host is still pending.
- The project has not completed Apple Developer ID signing and notarization. A DMG may require **Open Anyway** in macOS Privacy & Security settings.
- The repository includes the macOS build workflow and smoke checks. Their presence does not mean that a current release has passed every real-device check.
