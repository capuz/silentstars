---
repo: "sd0xdev/sd0x-harness"
name: "sd0x-harness"
description: "The harness layer for Claude Code — a reference implementation of harness engineering with hook-enforced dual review, state-machine gates that survive context compaction, and fail-closed safety where it counts. Quality gates that AI can't skip."
readmeQualityOk: true
url: "https://github.com/sd0xdev/sd0x-harness"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [93]
topics: ["claude-code", "codex", "skills", "agent-harness", "claude-code-plugin", "harness-engineering"]
stars: 197
forks: 28
openIssues: 6
closedIssues: 6
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-01-30T16:19:10Z"
lastCommitAt: "2026-12-28T07:58:39Z"
lastReleaseAt: "2026-02-05T10:15:23Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 87
undervaluedScore: 34
maintainers: ["sd0xdev"]
openGraphImageUrl: "https://opengraph.githubassets.com/7aa568759b0335e4089ae9c62c4719c529a717d5cece06d9f019a6e8cba5f7c6/sd0xdev/sd0x-harness"
discussionCount: 0
---

# sd0x-harness

The Claude Code plugin you install from this repository is still named `sd0x-dev-flow`.

**Language**: English | [繁體中文](https://github.com/sd0xdev/sd0x-harness/blob/HEAD/README.zh-TW.md) | [简体中文](https://github.com/sd0xdev/sd0x-harness/blob/HEAD/README.zh-CN.md) | [日本語](https://github.com/sd0xdev/sd0x-harness/blob/HEAD/README.ja.md) | [한국어](https://github.com/sd0xdev/sd0x-harness/blob/HEAD/README.ko.md) | [Español](https://github.com/sd0xdev/sd0x-harness/blob/HEAD/README.es.md)

> The harness layer for Claude Code.

**Let the model choose the path. Keep "done" verifiable.**

Claude plans the work and decides how to do it. Codex, the default reviewer, checks the result separately and reads the project for itself. A change counts as finished only when its checks have passed after the last edit:

- **Code**: a Codex review, then `/precommit`, which runs the lint, build and test steps your project has.
- **Documents** (`.md`): a Codex document review.

Edit again, and the checks for that kind of file are due again. The plugin reminds Claude what is still due.
