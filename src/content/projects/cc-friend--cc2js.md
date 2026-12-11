---
repo: "cc-friend/cc2js"
name: "cc2js"
description: "CLI that converts Bun-compiled binaries of any Claude Code version into a pure JavaScript build that runs on plain Node 18+"
readmeQualityOk: true
url: "https://github.com/cc-friend/cc2js"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [82]
topics: ["anthropic", "bun", "claude", "claude-code", "cli", "compatibility", "extract", "node", "npm", "pure-javascript"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-06-27T19:02:35Z"
lastCommitAt: "2026-12-11T19:57:26Z"
lastReleaseAt: "2026-12-11T19:57:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 47
maintainers: ["tomchen", "mgeha"]
openGraphImageUrl: "https://opengraph.githubassets.com/7442f8d8c916f49998ee950737c22eeb670a4822b0e6346de5afd9ea54b388e9/cc-friend/cc2js"
discussionCount: 0
---

# cc2js

**English** | [中文](https://github.com/cc-friend/cc2js/blob/HEAD/README.zh.md) | [Français](https://github.com/cc-friend/cc2js/blob/HEAD/README.fr.md)

> **Important**
>
> **Claude Code 2.1.337 is the last version cc2js can convert.** From 2.1.339, released on December 7, 2026, Anthropic compiles Claude Code ahead of time (AOT) into machine code, so its binaries no longer contain any JavaScript to convert. `cc2js`, `latest`, `stable` and any newer version therefore install **2.1.337** (2.1.338 was never released). See [Why 2.1.337 is the last version](#why-21337-is-the-last-version).

This CLI tool can convert Bun-compiled binaries of Claude Code (any version up to 2.1.337) into a pure JavaScript (Node.js) build that runs on plain **Node 18+**. No Bun runtime required. Built on [unbun](https://github.com/cc-friend/unbun).
