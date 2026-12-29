---
repo: "kakao/prevue"
name: "prevue"
description: "Your agent finally sees the Compose UI it builds. Jetpack Compose and Compose Multiplatform Previews in your browser, redrawn a second after every save — no Android Studio, no build."
readmeQualityOk: true
url: "https://github.com/kakao/prevue"
language: "Kotlin"
languages: ["Kotlin", "Python"]
languagePcts: [41, 23]
topics: ["ai-agents", "android", "claude-code", "claude-code-plugin", "cli", "codex", "compose-preview", "developer-tools", "hot-reload", "jetpack-compose"]
stars: 167
forks: 9
openIssues: 1
closedIssues: 10
watchers: 1
contributors: 14
recentReleases: 10
createdAt: "2026-10-22T05:15:15Z"
lastCommitAt: "2026-12-29T05:36:25Z"
lastReleaseAt: "2026-11-12T07:45:45Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 98
undervaluedScore: 33
maintainers: ["origogi-bot[bot]", "Origogi"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1429273926/566322f3-a091-4f1d-88c4-90a288dd7f06"
discussionCount: 6
---

alt="Pointing, hot swap, interactive and every screen on the Pearl sample app">

Your agent can edit a Compose screen, but it can't see it. So after every edit you wait for an Android Studio build to check it, and explain what's wrong with a screenshot.
Prevue redraws the Preview about a second after each save and shows it to your agent. The agent edits and checks on its own, and you only look at the finished screen.

       alt="The UI fix loop, before and after Prevue">

## Your agent checks its own work

Give it a design — a Figma frame, a screenshot, a mockup — and the agent edits, looks at the redrawn Preview, compares it with the design, and edits again on its own. You confirm the finished screen in your browser.

```
Make the ForYouScreen header match this screenshot
```

       alt="The agent matching a Preview to a mockup on its own">

Screens that only change when you tap or drag work the same way. The agent switches the Preview into interactive mode, sends touches, and gets the new picture back.
