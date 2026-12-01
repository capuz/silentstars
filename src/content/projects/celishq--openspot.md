---
repo: "celishq/openspot"
name: "openspot"
description: "MacOS controls + shortcuts + widgets, extensible by coding agents"
readmeQualityOk: true
url: "https://github.com/celishq/openspot"
homepage: "https://openspot.sh"
language: "Swift"
languages: ["Swift"]
languagePcts: [94]
topics: ["ai-agents", "claude-code", "developer-tools", "launcher", "mac-launcher", "macos", "menubar-app", "productivity", "swift", "swiftui"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-11-05T23:45:38Z"
lastCommitAt: "2026-12-01T21:48:07Z"
lastReleaseAt: "2026-11-25T10:35:13Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 61
maintainers: ["tonypinkevych", "tolkokolom", "anastasiia-nahaiska"]
openGraphImageUrl: "https://opengraph.githubassets.com/621d8ac6eb75775af9c12f216540e2f902fb07c4e139f65bb9f0b942838c93d2/celishq/openspot"
---

## About

If you use coding agents, you've probably started making small tools for yourself, like something that watches your
pull requests or a controller for the lamps in your room. On macOS, each of those quietly turns into an app, and that's
where it gets annoying, with permission prompts for every new one, a paid Apple developer account just to send it to a
friend, and another Xcode build whenever you want to change a line.

Openspot is the launcher we built so these tools don't have to be apps. Each tool (we call them spots) is just an
executable that prints a few lines of plain text, and Openspot turns that into native UI on a panel you open with a
hotkey, with cards, lists, buttons and search results that look like they belong on a Mac. When a script needs more, it
can bring its own SwiftUI view, and when it needs the system, the `openspot` command gives it the screen, the
clipboard, calendars, windows and more as we add them.
