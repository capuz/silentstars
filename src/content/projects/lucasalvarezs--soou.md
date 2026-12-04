---
repo: "LucasAlvarezS/soou"
name: "soou"
description: "A second brain for your AI agents, and the harness that puts them to work. Local, plain Markdown, zero dependencies, any vendor."
readmeQualityOk: true
url: "https://github.com/LucasAlvarezS/soou"
language: "Python"
languages: ["Python"]
languagePcts: [89]
topics: ["agents", "claude-code", "codex", "llm", "llm-wiki", "mcp", "memory", "second-brain"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-09T19:56:20Z"
lastCommitAt: "2026-12-04T19:48:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 28
maintainers: ["LucasAlvarezS"]
openGraphImageUrl: "https://opengraph.githubassets.com/6c4a7d5f201e8dd4106b767c151cadfeb4aa04a0e8977caccb68c0979ab24d67/LucasAlvarezS/soou"
---

# soou

**A second brain for your AI agents, and the harness that puts them to work.**

It keeps what you learned while working, connects it into a graph, and hands it
to any agent before it answers. Then it classifies your task, picks the right
agent and model for the job, and runs it on its own git branch.

Local, plain Markdown, zero dependencies, and tied to no vendor.

**English** · [Español](https://github.com/LucasAlvarezS/soou/blob/HEAD/README.es.md)

---

## The problem

Every session with an AI agent starts from zero. You explain your stack again,
your decisions, why you dropped that library. The agent solves it, the window
closes, and all that context evaporates. Tomorrow you explain it again.

It gets worse with several agents: what you told one, the other never knew.

And once you do have context, there is a second problem. Every task goes to the
same agent and the same model, whether it is renaming a variable or planning a
migration.

## Two halves that need each other

soou is a **brain** and a **harness**, and neither works well alone.
