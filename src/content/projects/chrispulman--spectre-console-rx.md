---
repo: "ChrisPulman/Spectre.Console.Rx"
name: "Spectre.Console.Rx"
description: "A reactive extension of Spectre.Console Live, Progress, and Status"
readmeQualityOk: true
url: "https://github.com/ChrisPulman/Spectre.Console.Rx"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["console", "live", "progress", "reactive", "spectre", "status"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-08-23T23:12:57Z"
lastCommitAt: "2026-12-12T18:51:12Z"
lastReleaseAt: "2026-05-23T18:16:15Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 85
undervaluedScore: 48
maintainers: ["renovate[bot]", "ChrisPulman"]
openGraphImageUrl: "https://opengraph.githubassets.com/1e2eec2c5c6a9fddde5d9c8208219401582e2538d2595b3b1582cd3ccc930e36/ChrisPulman/Spectre.Console.Rx"
fundingLinks: ["GITHUB:https://github.com/ChrisPulman"]
---

# Spectre.Console.Rx

Reactive console applications built on a Spectre.Console-compatible API.

`Spectre.Console.Rx` provides observable-first entry points for live console
experiences such as status spinners, progress bars, live displays, prompts,
renderables, ANSI output, JSON rendering, image rendering, ReactiveUI routing,
and testable console output.

The console API builds on [Spectre.Console](https://github.com/spectreconsole/spectre.console)
and uses [ReactiveUI.Primitives](https://reactiveui.net/documentation/primitives/)
for observable operations and scheduling.

- [Packages and installation](#packages)
- [Quick start](#quick-start)
- [User guide](#user-guide)
- [Full API reference](#full-api-reference)
- [Examples](#examples)
- [Troubleshooting](#troubleshooting)

## Packages

Choose one family for the entire application, including test projects. Both families
expose the same terminal types in the `Spectre.Console.Rx` namespaces. If you use
both families in one project graph, the compiler can find duplicate types.
