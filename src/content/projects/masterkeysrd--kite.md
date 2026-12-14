---
repo: "masterkeysrd/kite"
name: "kite"
description: "TUI Engine based on the DOM Architecture"
readmeQualityOk: true
url: "https://github.com/masterkeysrd/kite"
homepage: "https://masterkeysrd.github.io/kite/"
language: "Go"
languages: ["Go"]
languagePcts: [92]
stars: 7
forks: 0
openIssues: 2
closedIssues: 12
watchers: 1
contributors: 1
recentReleases: 2
createdAt: "2026-05-22T15:40:42Z"
lastCommitAt: "2026-12-14T19:53:33Z"
lastReleaseAt: "2026-12-03T19:05:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 62
maintainers: ["masterkeysrd"]
openGraphImageUrl: "https://opengraph.githubassets.com/16c8071828782f01cebea06cb3a84e8526d04feb8f9d1a757d21763002079ab2/masterkeysrd/kite"
---

## Why Kite

- **The web model, in Go.** A logical DOM, a CSS-like cascade with `:hover` and `:focus`,
  Flexbox and Grid layout, and capture/target/bubble events.
- **One component model, two ports.** Write Kitex components (or build the DOM directly) and run them in a **terminal** or in a **GFX** window drawn by the GPU on macOS, Linux, Windows and the browser.
- **Pure Go.** No cgo on any platform; native APIs are called through generated bindings.
- **Built to be tested.** Headless test harnesses for both ports, plus a DevTools inspector for running apps.

Kite sits between TUI libraries such as Bubble Tea and GUI toolkits such as Fyne or Gio: the same app structure and the same ecosystem packages work in both worlds.

## Status

Kite is **pre-1.0**. The API still changes, and breaking changes land without deprecation periods until the first release.
