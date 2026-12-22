---
repo: "yistar04/dsh-requirements-alignment"
name: "dsh-requirements-alignment"
description: "Lightweight requirement alignment for DeepSeek Harness — align important decisions before execution without a full spec workflow."
readmeQualityOk: true
url: "https://github.com/yistar04/dsh-requirements-alignment"
homepage: "https://www.npmjs.com/package/dsh-requirements-alignment"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [82]
topics: ["agent", "ai-agent", "cordis", "deepseek-harness", "dsh-plugin", "requirement-alignment"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-08-14T15:03:38Z"
lastCommitAt: "2026-12-22T09:36:23Z"
lastReleaseAt: "2026-12-22T09:38:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 31
maintainers: ["yistar04"]
openGraphImageUrl: "https://opengraph.githubassets.com/2d6a4da16d63a9bf5db14b84878d73d96b53d7481387931097b971cf1e34eee1/yistar04/dsh-requirements-alignment"
---

# dsh-requirements-alignment

> **Stop long-running agents from quietly changing what you asked for.**
>
> 让 DSH Agent 自己做工程决策，但别让它在长任务里悄悄改需求、扩范围、换架构。

`dsh-requirements-alignment` is a lightweight runtime drift guard for **DeepSeek Harness (DSH)**. It turns the user's intent into a durable requirement baseline, stays out of the way while the agent works, and only interrupts when the next step would materially change the direction.

**You decide the direction. The agent decides the engineering.**

Current release: **v0.6.0**, targeting DeepSeek Harness **0.3.0-rc.4**. Requires Node.js **^24.22.3 || >=26.13.1**. See the [compatibility report](https://github.com/yistar04/dsh-requirements-alignment/blob/HEAD/docs/DSH-COMPATIBILITY.md) for verified behavior and limits.

## The problem

Long-running coding agents are good at keeping momentum. That is also how they can drift.

A task may start as:

```text
Fix the result-page filter.
Do not refactor backend logic.
```

Later the agent discovers that a cleaner solution would require backend changes. Without an explicit guardrail, it may simply expand the scope and continue.

Requirements Alignment changes that behavior:
