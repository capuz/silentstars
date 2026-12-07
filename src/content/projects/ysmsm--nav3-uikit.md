---
repo: "ysmsm/nav3-uikit"
name: "nav3-uikit"
description: "Native UIKit navigation for Compose Multiplatform apps built on Navigation 3"
readmeQualityOk: true
url: "https://github.com/ysmsm/nav3-uikit"
homepage: "https://central.sonatype.com/artifact/dev.seungmin.nav3/nav3-uikit"
language: "Kotlin"
languages: ["Kotlin", "Swift"]
languagePcts: [71, 29]
topics: ["compose-multiplatform", "ios", "jetpack-compose", "kotlin", "kotlin-multiplatform", "navigation", "navigation3", "uikit"]
stars: 9
forks: 0
openIssues: 2
closedIssues: 4
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-10-16T12:43:43Z"
lastCommitAt: "2026-12-07T10:31:12Z"
lastReleaseAt: "2026-10-16T16:35:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 28
maintainers: ["ysmsm"]
openGraphImageUrl: "https://opengraph.githubassets.com/807ef86e027a26c78f91997c9935138b7450cc11f35b6ee2e4f8ec7310c29f11/ysmsm/nav3-uikit"
discussionCount: 0
---

Rename `NavDisplay` to `NativeNavDisplay` and your iOS screens run in a real `UINavigationController`, with system swipe-back, large titles, and sheets. `NativeTabDisplay` adds a native `UITabBarController`. On Android and desktop, both fall back to `NavDisplay`.

```diff
- NavDisplay(
+ NativeNavDisplay(
      backStack = backStack,
      onBack = { backStack.removeLastOrNull() },
      entryProvider = entryProvider { /* unchanged */ },
  )
```

[Install](#install) · [Quick start](#quick-start) · [Tabs](#tabs) · [Compatibility](#compatibility) · [Limitations](#limitations) · [How it works](https://github.com/ysmsm/nav3-uikit/blob/HEAD/docs/how-it-works.md)
