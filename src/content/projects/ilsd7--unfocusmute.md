---
repo: "ilsd7/UnfocusMute"
name: "UnfocusMute"
description: "A lightweight Windows tray app that automatically mutes selected games and apps in the background, then unmutes them when they regain focus."
readmeQualityOk: true
url: "https://github.com/ilsd7/UnfocusMute"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["audio", "gaming", "mute", "no-telemetry", "rust", "tray-app", "volume-control", "windows", "offline", "privacy"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-05-16T18:01:04Z"
lastCommitAt: "2026-12-16T01:03:06Z"
lastReleaseAt: "2026-12-16T00:08:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 57
maintainers: ["ilsd7"]
openGraphImageUrl: "https://opengraph.githubassets.com/19129569e48e71ce1d0bf66d11538a6ccab06e91925dbbb5f0bbfd0d9295cd4f/ilsd7/UnfocusMute"
---

---

### What is this?

UnfocusMute is a lightweight Windows tray app that automatically mutes selected games and apps when they go into the background, then unmutes them when they return to the foreground.

When you use `Alt`+`Tab` to leave a game that has no background mute option, UnfocusMute keeps it quiet until you switch back. You can also use it with any other app, including your browser.

UnfocusMute is a native Windows app written in Rust. The executable is about 500 KB. You can run it directly without installing the app or a separate runtime.

## Download

Supports Windows 10 (version 1703 or later) and Windows 11.

Extract the downloaded ZIP file and move the `UnfocusMute-windows-x64` folder wherever you want to keep it.<br>
Then run the `.exe` file from that folder (for example, `UnfocusMute-v2.0.0.exe`).

> **Note:** Because code signing is costly, the Windows executable is unsigned. This means you may see a SmartScreen or “Unknown publisher” warning the first time you run it. To verify the file’s origin and integrity, see [Transparency and Release File Verification](#transparency-and-release-file-verification).
