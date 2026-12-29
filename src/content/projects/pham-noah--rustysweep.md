---
repo: "pham-noah/rustysweep"
name: "rustysweep"
description: "Disk cleaner add-on for rustyfiles: frees the space that comes back by itself (browser and app caches, temp files, crash dumps, package caches)"
readmeQualityOk: true
url: "https://github.com/pham-noah/rustysweep"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 6
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-12-25T21:06:11Z"
lastCommitAt: "2026-12-29T17:47:02Z"
lastReleaseAt: "2026-12-27T20:03:31Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 63
maintainers: ["pham-noah", "scarlel96-design"]
openGraphImageUrl: "https://opengraph.githubassets.com/eb1b40fc43583179536a9cd9e4da46c3877f464981529106e20f7c5f94f6bd6a/pham-noah/rustysweep"
---

Browser, Electron and WebView2 caches, shader caches, temp files and package caches, found by the way
  programs lay their folders out, never history, cookies, passwords or your own files.<br>
  An add-on for <a href="https://github.com/gelenmedya/rustyfiles">rustyfiles</a>, written in Rust.<br>
  Beside the cleaner it has a Usage page with the size of every folder on each fixed drive, a
  Memory page that shows what is using RAM and which program keeps asking for more, and a Startup
  page that switches sign-in programs the way Task Manager does.

## What it frees

- browser caches: Chromium browsers (Chrome, Edge, Brave, Helium, …), Firefox and its forks
- Electron apps and WebView2 folders
- shader caches (NVIDIA, AMD, Intel, DirectX)
- Temporary files nobody has touched for 7 days (`rustyfiles-arsiv` is never touched), crash dumps and the Windows Error Reporting queue
- package and tool caches (uv, npm, pip, cargo, Gradle, Go, NuGet, Yarn, pnpm, Electron, Dart pub,
  Playwright browsers, the VS Code C++ cache, JetBrains IDE caches), unchecked by default
- the Recycle Bin stays off unless you tick it
