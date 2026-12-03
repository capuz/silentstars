---
repo: "marukolibro/Perch"
name: "Perch"
description: "A quiet place to read code while your agents work. A light native code viewer for reviewing what agents changed, about 50 MB idle."
readmeQualityOk: true
url: "https://github.com/marukolibro/Perch"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 5
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 7
createdAt: "2026-11-20T08:13:49Z"
lastCommitAt: "2026-12-03T02:17:14Z"
lastReleaseAt: "2026-12-02T08:10:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 67
maintainers: ["coolpope"]
openGraphImageUrl: "https://opengraph.githubassets.com/ff0a2d3ebfac0860561e4b90d427c7aa2c608c4445761b459dc18f039fade6f2/marukolibro/Perch"
---

A quiet place to read code while your agents work.

  English · <a href="README.zh-CN.md">简体中文</a>

When agents write most of the code, you still need a place to see what changed, read it closely and fix a line by hand. An IDE is more than that job needs. Perch is a native code viewer with light editing, and it does only that job.

- **Light.** About 50 MB of memory when idle with a file open. The interface is drawn natively with Metal, with no webview, and language servers start only when you need them.
- **Made for reading agents' work.** Perch remembers how far you have read, and your progress survives an agent's commits.
- **Safe beside an agent.** It never touches your Git index, `HEAD` or branches, and it asks before overwriting a file an agent has just rewritten.

Perch is built in Go with [MyGo](https://github.com/egoist/mygo).

## Install

Download Perch from [Releases](https://github.com/marukolibro/Perch/releases).
