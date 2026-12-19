---
repo: "trunghieupham59/viezan"
name: "viezan"
description: "Viezan - AI Translation Desktop App"
readmeQualityOk: true
url: "https://github.com/trunghieupham59/viezan"
language: "Swift"
languages: ["Swift", "C++"]
languagePcts: [46, 27]
topics: ["ai-tool", "extensions", "translate", "translate-toolkit"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-12T03:56:24Z"
lastCommitAt: "2026-12-19T09:31:38Z"
lastReleaseAt: "2026-05-03T15:45:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 55
maintainers: ["trunghieupham59", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1736a2c6aeb07de437ad457fade312b739eea58a4968c17e6ffb0aab68b8751f/trunghieupham59/viezan"
---

# Viezan

Local-first AI chat, translation, dictionary and live interpretation for desktop.
The application is now implemented in **SwiftUI/AppKit + Swift on macOS** and
**Qt Quick/QML + C++ on Windows/Linux**. There is no Electron main process,
preload, renderer host, updater, builder or Electron dependency in the active
application or package manifest. Version 2.5.0 is the first release line that
officially retires the Electron app; earlier Electron builds are no longer maintained.

This checkout is a **source migration awaiting full runtime acceptance**.
The macOS Desktop Review 18 bundle was rebuilt and opened on 2026-10-27
from the latest UI source. macOS automated tests and the Release build now pass
in CI. Windows/Linux builds complete; cross-platform regression and CodeQL follow-up
are tracked in PR #178. Full feature and visual acceptance remain separate from CI.
Existing GitHub releases may still be the previous app.
