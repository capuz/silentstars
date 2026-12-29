---
repo: "54dsb1/dsh-stream-agent"
name: "dsh-stream-agent"
description: "DeepSeek Harness single-stream agent plugin: streaming tool calls, context compaction, token budgets, prefix-cache-aware requests, and PTC-compatible code execution."
originalDescription: "DeepSeek Harness single-stream agent plugin: streaming tool calls, context compaction, token budgets, prefix-cache-aware requests, and PTC-compatible code execution."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/54dsb1/dsh-stream-agent"
homepage: "https://www.npmjs.com/package/@hugesb/dsh-stream-agent"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [81]
topics: ["dsh", "dsh-plugin", "agent-loop", "ai-agent", "context-compaction", "cordis", "deepseek-harness", "prompt-cache", "ptc", "single-stream"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-15T09:01:34Z"
lastCommitAt: "2026-12-29T17:40:46Z"
lastReleaseAt: "2026-11-26T16:33:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 63
maintainers: ["54dsb1"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c827337f7f6787fda31697cd662e6f31103b2e6d91948f1d6539431714a9f5b/54dsb1/dsh-stream-agent"
---

# DSH Stream Agent

[English](https://github.com/54dsb1/dsh-stream-agent/blob/HEAD/README.en.md) · [Quick start](#快速开始) · [Control page](#control-bar) · [Context](https://github.com/54dsb1/dsh-stream-agent/blob/HEAD/docs/limits.md) · [StreamBash](https://github.com/54dsb1/dsh-stream-agent/blob/HEAD/docs/streambash.md) · [Changelog](https://github.com/54dsb1/dsh-stream-agent/blob/HEAD/CHANGELOG.md)

Call tools while generating inside DeepSeek Harness. After the model starts an operation, the plugin sends the result back to subsequent requests. Long output can be retrieved by handle, and older conversations can be compacted before they are queried. The model can answer directly in the body; task lists and `tf-final` are both optional.

| Environment | Requirement |
| --- | --- |
| Current version | `0.8.7` |
| DeepSeek Harness | `>=0.2.2-rc.1` |
| Node.js | `>=22.18` |

*The control page preview uses simulated session data.*
