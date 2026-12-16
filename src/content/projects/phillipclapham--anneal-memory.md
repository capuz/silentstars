---
repo: "phillipclapham/anneal-memory"
name: "anneal-memory"
description: "Memory you own for AI agents: a log of what happened, plus one file your own model rewrites a day at a time, every version kept. Zero dependencies; MCP, CLI and library."
readmeQualityOk: true
url: "https://github.com/phillipclapham/anneal-memory"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent-memory", "ai-agents", "ai-memory", "compression", "llm", "mcp", "memory-management", "model-context-protocol", "python"]
stars: 12
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-03-31T23:31:19Z"
lastCommitAt: "2026-12-16T16:08:18Z"
lastReleaseAt: "2026-04-14T02:22:46Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 50
maintainers: ["phillipclapham"]
openGraphImageUrl: "https://opengraph.githubassets.com/658089b5f41da481309a91660d55ae8f7e553ecec215352dfee4fc064b0c5bc5/phillipclapham/anneal-memory"
---

# anneal-memory

**Memory for AI agents: a log of what happened, and one memory file that gets rewritten a day at a time.**

An agent records episodes as it works (decisions, observations, open questions, outcomes). Now and then a model rewrites one memory file from the old file plus one day of those episodes. The agent loads that file at the start of every session. The store is a local SQLite file with no dependencies beyond the Python standard library. Every version of the memory file is kept.

anneal-memory calls no model itself. It builds the prompt, you run it on whatever model you like, and it keeps the reply.
