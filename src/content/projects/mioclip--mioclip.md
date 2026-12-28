---
repo: "mioclip/mioclip"
name: "mioclip"
description: "Native high-performance Windows selection toolbar built with Rust — PopClip for Windows | 原生高性能 Windows 划词工具条（PopClip 替代），Rust 打造，支持 QuickJS 扩展与声明式取词规则"
readmeQualityOk: true
url: "https://github.com/mioclip/mioclip"
homepage: "https://mioclip.github.io"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["clipboard", "desktop-app", "popclip", "productivity", "quickjs", "rust", "text-selection", "toolbar", "utility", "windows"]
stars: 173
forks: 9
openIssues: 5
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-12-16T08:05:42Z"
lastCommitAt: "2026-12-28T07:56:07Z"
lastReleaseAt: "2026-12-24T11:57:36Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 77
undervaluedScore: 30
maintainers: ["821869798"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b550591f2a5d296cd23aef390088170f2cf93a80977b1420069945170a929ad/mioclip/mioclip"
---

https://github.com/user-attachments/assets/e6093967-b928-4fc1-a837-b2071c18d9e9

`MioClip` brings the PopClip workflow natively to Windows: select text in any application and a lightweight action bar appears beside your cursor—ready to search, translate, copy, open links, format code, or trigger your own QuickJS / shell scripts.

Built with **pure Rust** and the **NSH (`nsh` 0.11.1)** native UI runtime, MioClip eliminates Electron/WebView bloat completely, achieving **0 idle wakeups/sec**, **0% idle CPU**, and **ultra-low memory footprint** in the background tray.

---

## Three Non-Negotiable Principles

1. **Zero Focus Stealing.** Activating the source window must never happen when showing the action bar—otherwise the user's text selection collapses and actions fail.
2. **Zero Intrusion.** Never pop up when nothing is selected; stay silent in full-screen games, presentations, and remote-desktop windows; yield whenever the user presses shortcuts themselves.
3. **Lossless Clipboard Preservation.** When falling back to clipboard capture, MioClip backs up and restores every clipboard format—including rich text, images, metafiles, and custom formats.

---
