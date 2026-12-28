---
repo: "YushangLu/AM-Hub"
name: "AM-Hub"
description: "AM Hub — a native Apple Music desktop player and library manager built with Go and Gio."
readmeQualityOk: true
url: "https://github.com/YushangLu/AM-Hub"
language: "Go"
languages: ["Go"]
languagePcts: [97]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-12-21T07:41:10Z"
lastCommitAt: "2026-12-28T07:57:05Z"
lastReleaseAt: "2026-12-27T11:38:41Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 79
undervaluedScore: 28
maintainers: ["YushangLu"]
openGraphImageUrl: "https://opengraph.githubassets.com/5d6b97defcc7dcf1a4acefa4b56871ab121159ed06df08f6488aa593bbb63b66/YushangLu/AM-Hub"
---

# AM Hub

**English** · [简体中文](https://github.com/YushangLu/AM-Hub/blob/HEAD/README.zh-CN.md)

AM Hub is a native desktop music player written in Go with a [Gio](https://gioui.org/) interface. It brings Apple Music catalog browsing, your local music library, synchronized lyrics, queue management, AutoMix and download tasks into one desktop app. The interface is drawn directly by the application; no browser runtime, Electron or WebView is required.

## Download

Windows x64 builds are published on the repository's [Releases page](https://github.com/YushangLu/AM-Hub/releases/latest):

- **Offline installer** — requests administrator approval, installs under `Program Files\AM Hub`, creates shortcuts and registers an uninstaller. Running a newer installer detects the existing installation and updates it in place while keeping your folder, shortcuts, settings and downloads.
- **Portable ZIP** — extract and run `AM Hub\AM Hub.exe` without installing.

Both assets are rebuilt from source by GitHub Actions and include the client, AMDL, the pinned wrapper-lite/QEMU runtime, and FFmpeg/FFprobe. The installer is unsigned; verify the attached `SHA256SUMS.txt`.
