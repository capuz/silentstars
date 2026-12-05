---
repo: "Ariestar/sivtr"
name: "sivtr"
description: "A unified agent memory workspace for human and agent"
originalDescription: "A unified agent memory workspace for human and agent | 一个统一的agent记忆工作空间"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Ariestar/sivtr"
homepage: "https://sivtr.pages.dev/"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["agent", "cli", "rust", "sivtr", "output", "workspace", "search", "dsh-plugin", "dsh-plugins"]
stars: 259
forks: 25
openIssues: 17
closedIssues: 22
watchers: 0
contributors: 13
recentReleases: 0
createdAt: "2026-04-20T12:31:22Z"
lastCommitAt: "2026-12-05T19:38:43Z"
lastReleaseAt: "2026-08-18T05:09:12Z"
status: "thriving"
tags: ["funded"]
healthScore: 90
undervaluedScore: 29
maintainers: ["Ariestar", "renovate[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7b942bf4ed3441f8dab30da1d7e99fa752f4f513b61183d816cbf105768eef87/Ariestar/sivtr"
fundingLinks: ["CUSTOM:https://paypal.me/wolllf987", "CUSTOM:https://sivtr.pages.dev/zh-cn/project/sponsor/"]
discussionCount: 0
---

A unified memory space for agents and humans
  Let agents and terminals share the same context

  ·
  ·
  ·

---

## Why do you need sivtr?

Developers and Agents often waste time rebuilding context that already exists: terminal errors, test output, tool logs, and previous AI sessions. `sivtr` turns this local work into searchable memory, without requiring you to adopt a heavy knowledge system.

With `sivtr`, you can:

- Have an Agent fix the most recent failure without pasting logs yourself;
- Find yesterday's test output, build errors, or key decisions within seconds;
- Jump from a summary back to the original command output or Agent reply;
- Save a useful set of results as a variable such as `@failures` and keep using it in the next command.

> **Important**
>
> For Agent workflows, install the `sivtr` CLI, register MCP with `sivtr mcp install`, and optionally use the built-in `sivtr-memory` skill. MCP is the main path for Agents to read local evidence; the skill tells them when and how to call it.
