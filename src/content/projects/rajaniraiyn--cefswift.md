---
repo: "Rajaniraiyn/CefSwift"
name: "CefSwift"
description: "Build Chromium browsers and apps for macOS in Swift and SwiftUI, on official prebuilt CEF: Chrome tabs, extensions and profiles, without building Chromium."
readmeQualityOk: true
url: "https://github.com/Rajaniraiyn/CefSwift"
homepage: "https://cefswift.rajaniraiyn.dev/"
language: "Swift"
languages: ["Swift"]
languagePcts: [89]
topics: ["appkit", "cef", "chromium", "chromium-embedded-framework", "macos", "swift", "swift-package-manager", "swiftui", "web-browser", "webview"]
stars: 25
forks: 3
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2026-06-14T21:05:27Z"
lastCommitAt: "2026-12-18T22:25:29Z"
lastReleaseAt: "2026-11-29T20:38:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 54
maintainers: ["Rajaniraiyn", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1269546628/3339d60f-67ed-472d-ae94-29865c454e5e"
discussionCount: 1
---

# CefSwift

Build your own Chromium browser for the Mac in Swift. No Chromium checkout,
no fork to rebase, no Electron.

CefSwift is a Swift and SwiftUI binding for the official prebuilt
[Chromium Embedded Framework](https://github.com/chromiumembedded/cef)
(CEF). Chromium's tabs, profiles, extensions, bookmarks, history and
address-bar suggestions are Swift types; your app draws the interface.

**[Docs](https://cefswift.rajaniraiyn.dev/)** ·
[Your first browser](https://cefswift.rajaniraiyn.dev/start/first-browser) ·
[Examples](https://github.com/Rajaniraiyn/CefSwift/blob/HEAD/Examples/README.md) ·
[Known limits](https://cefswift.rajaniraiyn.dev/reference/known-limits)

## Quick start

A working browser (tab rail, address bar, bookmarks, history, extensions,
downloads, find bar, tab discarding) in two commands:

```sh
curl -fsSL https://raw.githubusercontent.com/Rajaniraiyn/CefSwift/main/Scripts/new-app.sh \
    | sh -s -- MyBrowser --template browser
cd MyBrowser && swift package --allow-writing-to-package-directory --allow-network-connections all \
    cef bundle --product MyBrowser && open dist/MyBrowser.app
```
