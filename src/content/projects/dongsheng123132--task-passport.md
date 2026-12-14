---
repo: "dongsheng123132/task-passport"
name: "task-passport"
description: "Open task handoff protocol for DeepSeek Harness, WorkBuddy, Claude Code and Codex — verified state, not chat logs"
originalDescription: "Open task handoff protocol for DeepSeek Harness, WorkBuddy, Claude Code and Codex — verified state, not chat logs"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/dongsheng123132/task-passport"
homepage: "https://taskpack.org"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [75]
topics: ["ai-agent", "deepseek-harness", "dsh-plugin", "handoff", "task-state", "agent-memory", "ai-agent-infrastructure", "claude-code", "codebuddy", "codex"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 3
createdAt: "2026-08-13T16:15:56Z"
lastCommitAt: "2026-12-14T10:05:40Z"
lastReleaseAt: "2026-11-03T03:13:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 44
maintainers: ["dongsheng123132", "claude", "mingdongtu"]
openGraphImageUrl: "https://opengraph.githubassets.com/63faf399d6e19cef78f52b20b296d6aa8db6a640b40b6996d99b4d8e0ef6f2b2/dongsheng123132/task-passport"
---

# Task Passport

Author: He Fangsheng (贺方升 / 贺去病; also known as Dosen) · [hequbing.com](https://www.hequbing.com)

The project's website card: [Task Passport · Task Passport](https://www.hequbing.com/#p-task-passport)

Lets a task carry its "current world state" across AI harnesses such as DeepSeek Harness, Claude Code, and Codex, handing off work without copying chat logs.

> **The passport stays home; the TaskPack goes out.**
> Task Passport is the persistent task state (versioned, locked, kept in the store);
> **TaskPack** is the packaged form of a single transfer (single file, self-contained, opened on someone else's machine).
> `护照 --pack--> TaskPack --land--> 新护照`

A project can have multiple task passports; a single task passport can go through multiple harnesses and multiple sessions.
