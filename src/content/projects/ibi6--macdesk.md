---
repo: "ibi6/macdesk"
name: "macdesk"
description: "Lightweight liquid-glass desktop shell & productivity suite for Windows 10/11 (Dock, Dynamic Island, Menu Bar, Launchpad & Desktop Widgets)"
originalDescription: "Lightweight liquid-glass desktop shell & productivity suite for Windows 10/11 (Dock, Dynamic Island, Menu Bar, Launchpad & Desktop Widgets)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ibi6/macdesk"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["desktop-shell", "dock", "dynamic-island", "electron", "launchpad", "menubar", "widgets", "windows"]
stars: 104
forks: 9
openIssues: 0
closedIssues: 28
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-12-05T07:11:10Z"
lastCommitAt: "2026-12-29T13:39:39Z"
lastReleaseAt: "2026-12-08T16:52:27Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 37
maintainers: ["ibi6", "GiantWiki"]
openGraphImageUrl: "https://opengraph.githubassets.com/0f6989abfb9458ff8911caa0404005812ae05347f0863031d91cb8a428c6f464/ibi6/macdesk"
---

MacDesk v1.3.0 completes the refactoring from Electron to **pure Rust + native Windows graphics pipeline (Direct3D 11 + DXGI + DirectComposition + Direct2D 1.1 + DirectWrite)**. The UI runtime does not depend on Chromium, Node.js, WebView2, or the .NET CLR. The program relies on Explorer to provide desktop shell and productivity features, and does not replace the Windows desktop or Explorer.

By default it uses the built-in **WARP software rendering** of Windows, but you can switch to a hardware GPU matching the primary display in settings. The interface redraws on demand and automatically stops frames when there are no animations. For each display, you can **separately** choose an animation frame rate cap of `30 / 60 / 90 / 120` or **follow the screen** (default) under “Preferences → Quick Settings”. Each display calculates its pacing from its own settings and current refresh rate, without slowing the others. For example, if the primary display is at 30 and the secondary at 120 with animations running at the same time, each still advances at its own rate. The WARP path also has additional animation throttling.
