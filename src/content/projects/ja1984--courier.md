---
repo: "ja1984/courier"
name: "courier"
description: "A native, fast and simple HTTP client for macOS"
readmeQualityOk: true
url: "https://github.com/ja1984/courier"
homepage: "https://ja1984.github.io/courier/"
language: "Swift"
languages: ["Swift"]
languagePcts: [98]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-11-04T10:56:24Z"
lastCommitAt: "2026-12-07T10:32:12Z"
lastReleaseAt: "2026-12-07T10:37:41Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 84
undervaluedScore: 50
maintainers: ["ja1984"]
openGraphImageUrl: "https://opengraph.githubassets.com/39fdfcbb5f42a0340aa0121c33ba405e02a2baefdb54660b829da2af0aba13d6/ja1984/courier"
---

A native, fast and simple HTTP client for macOS.<br>
  Paste a cURL command, hit <kbd>⌘</kbd><kbd>↩</kbd>, read the response, and save it to a collection.

## Why

Courier is a small SwiftUI app for the 90% of API work that doesn't need an account, workspaces or a heavyweight Electron app. It starts instantly, follows the macOS 26 design (light and dark), keeps everything on your Mac, encrypted, and can bring your Postman collections along.

## Features

**Requests**
- **Tabs** for working on several requests at once. When they don't fit, scroll them with the arrows at the ends of the tab bar or the scroll wheel. They're restored when you reopen the app, and <kbd>⇧</kbd><kbd>⌘</kbd><kbd>T</kbd> reopens tabs you closed.
- **Query params stay in sync with the URL.** Edit either one, and switch individual params and headers on or off.
- **Secrets stay hidden.** Values of headers like `Authorization`, `Cookie`, `X-API-Key` or anything named with "token", "secret" or "key" show as dots until you hover over the value or edit it. You can turn this off in Settings (<kbd>⌘</kbd><kbd>,</kbd>).
