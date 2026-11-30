---
repo: "mirsella/opencode-queue"
name: "opencode-queue"
description: "Queue OpenCode input until the current session is idle"
readmeQualityOk: true
url: "https://github.com/mirsella/opencode-queue"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["codex", "opencode", "queue"]
stars: 27
forks: 7
openIssues: 0
closedIssues: 8
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-04-15T18:20:30Z"
lastCommitAt: "2026-11-30T14:12:00Z"
lastReleaseAt: "2026-07-07T08:13:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 49
maintainers: ["mirsella", "ClemCa", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/32cdd92959b666086fd9507ef7b19f6a599a3f4c9c9d265d14032c8624991295/mirsella/opencode-queue"
---

# opencode-queue

A persistent queue for prompts, slash commands, shell commands, and fresh-session boundaries. Entries stay private until released and remember their agent, model, thinking variant, and files.

Requires **OpenCode v2, 2.0.27 or newer**. For OpenCode v1, use [1.x](https://github.com/mirsella/opencode-queue/tree/release/v1#install), tested against OpenCode 1.19.0.

## Install

Add the package to your OpenCode configuration and restart:

```json
{
  "plugins": ["opencode-queue"]
}
```

OpenCode installs the latest package and loads its server and TUI entrypoints.

## Commands

Enter these in OpenCode's normal input:
