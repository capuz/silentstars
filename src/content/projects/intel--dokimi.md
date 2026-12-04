---
repo: "intel/dokimi"
name: "dokimi"
description: "Dokimi (Greek δοκιμή, \"test, proof\") measures whether a skill, MCP doc source, agent profile or repository guidance actually helps a coding agent: paired on/off arm comparisons, novel-vs-known content analysis, and repository scans with graded agent runs."
readmeQualityOk: true
url: "https://github.com/intel/dokimi"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent-skills", "ai-agents", "benchmarking", "claude-code", "coding-agents", "evaluation", "llm-as-a-judge", "llm-evaluation", "mcp"]
stars: 43
forks: 13
openIssues: 139
closedIssues: 447
watchers: 1
contributors: 14
recentReleases: 2
createdAt: "2026-10-08T19:41:10Z"
lastCommitAt: "2026-12-04T04:41:27Z"
lastReleaseAt: "2026-11-11T03:57:29Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 42
maintainers: ["antonwolfy", "napetrov", "vchamarthi"]
openGraphImageUrl: "https://opengraph.githubassets.com/24a72f0f2e69ef664d886b30511dff439aa7ebe1d125bc4ab3ca81c5a35cfd50/intel/dokimi"
---

# Dokimi — A/B testing for agent context

Find out whether your agent's skills, documentation and repository instructions improve its work. Dokimi runs the same questions or coding tasks under different context conditions, compares the outcomes, and helps you investigate the difference.

Read the measured delta, uncertainty and task-level evidence together; one passing example does not establish a general benefit.

## What can you find out?

| Your question | What to inspect |
|---|---|
| Does this context help? | [Controlled arms, models, harnesses and cost](https://github.com/intel/dokimi/blob/HEAD/dokimi/docs/features/experiments.md) |
| Which parts of a skill matter? | [Knowledge probes, annotated passages, bundles and shortening](https://github.com/intel/dokimi/blob/HEAD/dokimi/docs/features/skills.md) |
| Will the agent use it? | [Discovery, routing, tool preference and instruction loading](https://github.com/intel/dokimi/blob/HEAD/dokimi/docs/features/discovery.md) |
| Does repository guidance work? | [Static claims, scopes, executable tasks and rule evidence](https://github.com/intel/dokimi/blob/HEAD/dokimi/docs/features/repositories.md) |
