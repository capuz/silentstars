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
languagePcts: [86]
topics: ["dsh", "dsh-plugin", "agent-loop", "ai-agent", "context-compaction", "cordis", "deepseek-harness", "prompt-cache", "ptc", "single-stream"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-15T09:01:34Z"
lastCommitAt: "2026-12-16T14:41:49Z"
lastReleaseAt: "2026-11-26T16:33:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 64
maintainers: ["54dsb1"]
openGraphImageUrl: "https://opengraph.githubassets.com/d883e0e72d3e9a4b8335bf02534acf30ba54596770223b8aa75176099d30218e/54dsb1/dsh-stream-agent"
---

# dsh-stream-agent

**v0.7.1** The default context window is 1,000,000 input tokens. Explicitly setting `maxInputTokens: 0` disables budget compaction. Tool projection uses `resultProjection`; the verbatim tier turns projection off. Keeps the most recent results, the original task text, and traceable evidence excerpts that can be re-queried. Avoid having a separate compaction plugin and this one take over the same session at once. The installed package ships with compiled artifacts. On Node 22.18+, `npm run build` rebuilds the modules changed in this revision, `npm test` runs offline regression tests, and `npm run replay` runs synthetic request replay.

Simplified Chinese · [English](https://github.com/54dsb1/dsh-stream-agent/blob/HEAD/README.en.md)
