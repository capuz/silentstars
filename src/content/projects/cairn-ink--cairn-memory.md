---
repo: "Cairn-ink/cairn-memory"
name: "cairn-memory"
description: "Cairn.ink Memory: lightweight cross-session memory for AI agents, with receipts."
readmeQualityOk: true
url: "https://github.com/Cairn-ink/cairn-memory"
homepage: "https://cairn.ink"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["ai-agents", "claude-code", "mcp", "memory", "provenance", "cairn-ink", "agent-memory", "local-first", "mcp-server", "sqlite"]
stars: 71
forks: 10
openIssues: 6
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 9
createdAt: "2026-09-04T16:26:09Z"
lastCommitAt: "2026-12-12T13:05:50Z"
lastReleaseAt: "2026-11-14T15:57:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 76
undervaluedScore: 33
maintainers: ["wsxqaza12"]
openGraphImageUrl: "https://opengraph.githubassets.com/510701e311524ef65df2bc92f998a4e419d410cbb82c5d94d7bf230c2b2ffbd4/Cairn-ink/cairn-memory"
discussionCount: 1
---

English · <a href="README.zh-TW.md">繁體中文</a>

A new Claude Code or Codex session often does not know the preferences and
project decisions from your earlier conversations, so you end up repeating
them. Cairn.ink Memory gives both tools one shared memory. Each memory keeps
the text it was saved from, so when one is wrong or out of date you can see
where it came from, then correct it or forget it.

- **Every memory has a source.** Each one keeps the text it was saved from, so
  you can check it before you trust it.
- **You can change it.** Correct a memory when things change, or forget it.
- **One memory for both tools.** Claude Code and Codex read and write the same
  store.
- **Your choice of home.** A database on your computer with no account, or
  cairn.ink when you want the same memory on every computer.

This is a developer preview. See the [current limits](#status) and the full
[known limitations](https://github.com/Cairn-ink/cairn-memory/blob/HEAD/docs/limitations.md).

## Install

```sh
npx @cairn-ink/memory setup
```

You need Node 22.16 or later, and Claude Code or Codex on your `PATH`.
