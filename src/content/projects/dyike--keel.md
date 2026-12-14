---
repo: "dyike/keel"
name: "keel"
description: "agent friendly ui framework"
readmeQualityOk: true
url: "https://github.com/dyike/keel"
language: "Go"
languages: ["Go"]
languagePcts: [96]
stars: 40
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-30T07:27:34Z"
lastCommitAt: "2026-12-14T10:04:35Z"
lastReleaseAt: "2026-10-06T02:28:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 39
maintainers: ["dyike"]
openGraphImageUrl: "https://opengraph.githubassets.com/80c0021470a7862e0833d5532306c5b71a3fe46ae4aa220ad6860ad4263a5e8b/dyike/keel"
---

# Keel

English | [简体中文](https://github.com/dyike/keel/blob/HEAD/README.zh-CN.md)

Build desktop UIs in pure Go, without HTML, CSS, JavaScript, or a WebView. [Gio](https://gioui.org) draws the interface, with Keel's patched copy in [`gio/`](https://github.com/dyike/keel/blob/HEAD/gio/) ([changes from upstream](https://github.com/dyike/keel/blob/HEAD/docs/upstream-patches.md)); `native/` provides permissions, screenshots, synthetic input, global hotkeys, system notifications, and a rich clipboard. Keel runs on macOS, Windows, and Linux, compiles to WebAssembly for the browser, and supports [Mobile (iOS / Android)](https://github.com/dyike/keel/blob/HEAD/docs/mobile.md).

Create an application:

```sh
go install github.com/dyike/keel/cmd/keel@latest
keel new my-app && cd my-app
keel run            # Run
keel build          # Package for the current platform (.app / .exe / Linux package with icons)
```

Start developing in the generated `app.go`. To explore the repository examples and component gallery:
