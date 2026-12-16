---
repo: "mengwEX/infinite-context"
name: "infinite-context"
description: "Agent-driven context compaction for long-running work across harnesses. First adapter: DeepSeek Harness. Codex and other PTC harnesses are planned."
readmeQualityOk: true
url: "https://github.com/mengwEX/infinite-context"
homepage: "https://github.com/mengwEX/dsh-block-ptc#readme"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [90]
topics: ["ai-agents", "context-management", "deepseek-harness", "dsh", "dsh-plugin", "ptc"]
stars: 104
forks: 9
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-10-15T03:15:18Z"
lastCommitAt: "2026-12-16T09:08:16Z"
lastReleaseAt: "2026-11-09T13:42:47Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 72
undervaluedScore: 22
maintainers: ["mengwEX"]
openGraphImageUrl: "https://opengraph.githubassets.com/72bb9bdcd1cbe4cf1fc7079e9173b2f42e4ac2a29e8ccd49bc95f4ffc478f865/mengwEX/infinite-context"
---

# Infinite Context

**English | [中文](https://github.com/mengwEX/infinite-context/blob/HEAD/README.zh.md)**

**Agent-driven context compaction for long-running work.** The agent decides when to compact and what to keep as work progresses. The model's per-request context window still has a fixed limit.

## Harness support

- **DeepSeek Harness (DSH):** the first adapter. The offline checks use DSH `0.2.2-rc.1`; newer host versions need separate verification. See [DSH installation](#install-deepseek-harness).
- **Codex and other harnesses with programmatic tool calling (PTC):** planned, not installable today. See the [adapter roadmap](https://github.com/mengwEX/infinite-context/blob/HEAD/docs/harness-adapters.md).

The agent manages its own context as work progresses: it decides **when to
compact, which blocks to organize, and what information to retain**. It can
organize context before a fixed token threshold is reached. Information still
needed for execution, replies or discussion is retained in full; material no
longer needed can be condensed or omitted.
