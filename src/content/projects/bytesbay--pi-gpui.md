---
repo: "bytesbay/pi-gpui"
name: "pi-gpui"
description: "A native GUI for the pi coding agent, built with Rust and GPUI. For macOS, Linux and Windows (beta)."
readmeQualityOk: true
url: "https://github.com/bytesbay/pi-gpui"
homepage: "https://pi-gpui.dev"
language: "Rust"
languages: ["Rust", "Fluent"]
languagePcts: [69, 21]
topics: ["ai-coding-agent", "claude-code", "codex", "coding-agent", "desktop-app", "gpui", "llm", "macos", "native-app", "pi"]
stars: 287
forks: 45
openIssues: 3
closedIssues: 19
watchers: 1
contributors: 14
recentReleases: 10
createdAt: "2026-11-04T22:12:59Z"
lastCommitAt: "2026-12-21T11:01:17Z"
lastReleaseAt: "2026-11-07T10:52:47Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 92
undervaluedScore: 32
maintainers: ["bytesbay", "crian", "danlinyu"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1446254310/c73c3256-8a01-493b-ab52-54331daa4224"
---

# Pi GPUI

A native GUI for the [pi](https://github.com/earendil-works/pi) coding agent, written in Rust with [GPUI](https://www.gpui.rs), the UI framework behind Zed. No Electron, no webview. It runs the pi you already have over RPC, with the same models, extensions, skills and sessions you use in the terminal. For macOS, Linux and Windows.

The app is 16 MB, its window is up in about 0.4 s, and it uses about 75 MB of memory at idle. Electron clients for pi take 0.5 to 1.1 s and 190 to 430 MB. Measured on an M1 Pro with no projects open, counting each app's own processes ([method and script](https://github.com/bytesbay/pi-gpui/blob/HEAD/docs/BENCHMARKS.md)).

[Website](https://pi-gpui.dev) · [Download](https://github.com/bytesbay/pi-gpui/releases/latest) · [Plugins](https://github.com/bytesbay/pi-gpui/blob/HEAD/docs/PLUGINS.md) · [中文](https://github.com/bytesbay/pi-gpui/blob/HEAD/docs/README.zh-CN.md)

## Install

**macOS** (Apple silicon and Intel, macOS 13 or newer)

```sh
brew install --cask bytesbay/tap/pi-gpui
```
