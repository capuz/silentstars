---
repo: "The-Wordlab/Android-UI-Analyser"
name: "Android-UI-Analyser"
description: "Give AI agents eyes on Android, iOS-simulator and web UIs: structured elements with stable IDs, not pixels. CLI + MCP server."
readmeQualityOk: true
url: "https://github.com/The-Wordlab/Android-UI-Analyser"
homepage: "https://the-wordlab.github.io/Android-UI-Analyser/"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["ai-agents", "android", "appium-alternative", "ios", "mcp", "qa-automation", "ui-testing", "uiautomator2"]
stars: 5
forks: 2
openIssues: 2
closedIssues: 2
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2026-06-19T19:42:07Z"
lastCommitAt: "2026-12-19T16:46:57Z"
lastReleaseAt: "2026-09-13T11:37:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 58
maintainers: ["eiliyaabedini"]
openGraphImageUrl: "https://opengraph.githubassets.com/cb4f193a0d3e0e4f3d6cc5521344b53b48469f53a30a9e1cdb82ce3313cc714d/The-Wordlab/Android-UI-Analyser"
---

# AuA

AuA helps agents test Android apps, iOS simulators, Mac apps and websites. Use the
`aua` command or the MCP server to find a control, act on it and verify the result in one call.

AuA reads the accessibility tree or browser DOM first. It returns controls with stable IDs,
labels and bounds. If the screen lacks accessibility data, AuA can also use images and OCR.
For example, `aua tap-and-analyze <id>` checks the current control, taps it and returns the
updated screen.

**[See it working](https://the-wordlab.github.io/Android-UI-Analyser/):** recordings of an agent
checking one feature on Android and iOS, finding a crash, and proving the fix.

Try it without installing AuA. With [`uv`](https://docs.astral.sh/uv/getting-started/installation/)
and `adb` on your computer and an Android device or emulator attached:

```bash
uvx aua doctor                     # checks adb, the attached device and the providers
uvx aua --format compact analyze   # the current screen as elements with stable IDs
```
