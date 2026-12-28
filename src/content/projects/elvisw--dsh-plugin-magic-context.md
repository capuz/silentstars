---
repo: "elvisw/dsh-plugin-magic-context"
name: "dsh-plugin-magic-context"
description: "Magic Context for DeepSeek Harness: reversible context reclaim, an out-of-band historian, an m[0]/m[1] memory baseline, project memories, and the compaction seam."
readmeQualityOk: true
url: "https://github.com/elvisw/dsh-plugin-magic-context"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [58, 22]
topics: ["dsh-plugin"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-10T13:27:14Z"
lastCommitAt: "2026-12-28T13:52:41Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 59
maintainers: ["elvisw"]
openGraphImageUrl: "https://opengraph.githubassets.com/11f46c6ef4e6aa248e8c69d65247c8cb0d35960995d9eda2830864707eaada46/elvisw/dsh-plugin-magic-context"
discussionCount: 0
---

# Magic Context for DeepSeek Harness — elvisw fork

> **English** | [简体中文](https://github.com/elvisw/dsh-plugin-magic-context/blob/main/README.zh-CN.md)

This is a port of [Magic Context](https://github.com/cortexkit/magic-context/) to DeepSeek Harness.

It remembers project facts across sessions, summarises older conversation history, and frees up
context by replacing tool output with placeholders. The model can retrieve the original output
when it needs it again.

## Install

Requires Node ≥ 22.19 for the plugin runtime; DSH `0.3.0-rc.2`, `0.3.0-rc.3` and `0.4.0-rc.1`
themselves require Node `^24.22.3` or `>=26.13.1`. `engines.dsh` accepts
[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) `0.2.1-rc.1`, `0.2.2-rc.1`,
`0.2.2-rc.5`, `0.3.0-rc.2`, `0.3.0-rc.3` and `0.4.0-rc.1`. The `0.3.0-rc.2`, `0.3.0-rc.3` and
`0.4.0-rc.1` checks covered the Windows `web` profile only; older entries remain declared.
The settings page and telemetry badge need the Web or desktop UI. For dsh-go, see [Android](#android).

```bash
dsh plugin --profile web add @elvisw/dsh-magic-context
```
