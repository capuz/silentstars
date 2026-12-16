---
repo: "fedigojs/scarp"
name: "scarp"
description: "Fast, lightweight native code editor & IDE (Go + Wails v3 + Svelte 5) with JetBrains-grade Git, 3-Way Merge, Remote SSH, Docker Services & built-in LSP manager."
readmeQualityOk: true
url: "https://github.com/fedigojs/scarp"
language: "Go"
languages: ["Go", "Svelte", "TypeScript"]
languagePcts: [43, 31, 23]
stars: 7
forks: 0
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-12-11T08:57:44Z"
lastCommitAt: "2026-12-16T14:44:39Z"
lastReleaseAt: "2026-12-13T10:48:12Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 83
undervaluedScore: 60
maintainers: ["voxquietam", "fedigojs"]
openGraphImageUrl: "https://opengraph.githubassets.com/8405c1332eb70b44edfd9afd2a4414c05d3c663d4d1998c9ff02daeb9b3fe146/fedigojs/scarp"
---

First-class Git &amp; 3-Way Merge, GitHub Pull Requests, Database Tool, HTTP Client, Debugger &amp; Profiler, Remote SSH projects, Docker Services, Pro Split Terminals, and an isolated built-in LSP manager — without bundled Chromium or a JVM.

---

## Why Scarp?

**Why the name?** A *scarp* is a steep cliff face, the clean edge left where the ground has been cut away. Scarp is what remains of a heavyweight IDE once everything it doesn't need is cut off: no Electron, no bundled Chromium, no JVM, no gigabytes of RAM. And from the top of a scarp you see the whole landscape, just as you see your whole codebase from here.

Modern editors often force a trade-off: heavyweight JVM-based IDEs offer deep Git, Database, HTTP, and debugging tools at the cost of high memory usage and slow startup, while browser-runtime editors consume gigabytes of RAM and ship minimal built-in tooling.

**Scarp** pairs a native Go backend with a thin Svelte 5 + CodeMirror 6 frontend inside the OS WebView (no bundled Chromium, no JVM):
