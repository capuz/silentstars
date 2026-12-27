---
repo: "mirsella/opencode-queue"
name: "opencode-queue"
description: "Queue OpenCode input until the current session is idle"
readmeQualityOk: true
url: "https://github.com/mirsella/opencode-queue"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["codex", "opencode", "queue"]
stars: 28
forks: 8
openIssues: 0
closedIssues: 8
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-04-15T18:20:30Z"
lastCommitAt: "2026-12-27T12:42:40Z"
lastReleaseAt: "2026-07-07T08:13:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 51
maintainers: ["mirsella", "ClemCa", "poespas"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f1a3bd7d47d86879a7f26d1cedbe138112fbee90f2503c0ec3e2d9a0c7af9f1/mirsella/opencode-queue"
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

## Sidebar

While a session has queued entries, or its queue is paused or failed, the session sidebar shows a Queue panel with the queue's status and entries. Entries have the same numbers as in `/queue:list`, so you can pass them to `/queue:edit` and `/queue:clear`. `⏱` marks a delay or due time, and `▸` marks the entry being sent, such as a running shell command. Click the title to collapse a list of more than two entries.

To disable the panel, set `sidebar.enabled` in the plugin options:
