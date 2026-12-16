---
repo: "Hanlen/tabby-ai-tools"
name: "tabby-ai-tools"
description: "AI assistant tools for Tabby terminal with Codex, OpenAI, DeepSeek, GLM, and Claude support"
readmeQualityOk: true
url: "https://github.com/Hanlen/tabby-ai-tools"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [48, 46]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-16T14:42:25Z"
lastCommitAt: "2026-12-16T02:11:54Z"
lastReleaseAt: "2026-11-02T06:15:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 54
maintainers: ["UClipbot"]
openGraphImageUrl: "https://opengraph.githubassets.com/b3b8a93e290a56184e0174b32c6f8922a286bb33e8cc0a69622c5f47d0610101/Hanlen/tabby-ai-tools"
---

[Demos](#demos) · [Quick start](#quick-start) · [Features](#features) · [Model connections](#model-connections) · [User guide](https://github.com/Hanlen/tabby-ai-tools/blob/HEAD/docs/guide.md) · [Release notes](https://github.com/Hanlen/tabby-ai-tools/releases) · [简体中文](https://github.com/Hanlen/tabby-ai-tools/blob/HEAD/README.zh-CN.md)

## Demos

### Coordinate two terminals

Open two terminals in Tabby, then ask **AI Tools** to pass files in both directions and verify the copies.

*In this Tabby recording, a local test backend copies `brief.md` from Tab 1 to Tab 2, copies `checks.txt` back, and verifies both files.*

Open an SSH tab in Tabby, then open **AI Tools**. Send a request like this, using the name of your SSH tab. Approve the operation if prompted.

> In the `staging` SSH tab, run `pwd` and show the result.

*In this recording, a local test backend runs `./check-health` through a real Tabby SSH connection to a loopback test server. AI Tools reads the shell output and reports HTTP 200.*
