---
repo: "Perseus-Computing-LLC/kibisis"
name: "kibisis"
description: "Local, encrypted memory for AI agents: recall by scope, trust state and date, tombstones that stick, a hash-chained journal and one-writer-at-a-time leases."
readmeQualityOk: true
url: "https://github.com/Perseus-Computing-LLC/kibisis"
homepage: "https://telarch.ai/kibisis"
language: "Python"
languages: ["Python"]
languagePcts: [93]
topics: ["local-first", "memory", "rust", "sqlcipher", "agent-memory", "ai-agents", "encryption", "llm", "mcp", "python"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-08T23:08:10Z"
lastCommitAt: "2026-11-30T15:17:46Z"
lastReleaseAt: "2026-10-31T00:39:57Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 71
maintainers: ["tcconnally", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8b837d5bd7a5771ad791a10f168b9f0ecc5db5cbcd3d270483ad337a83c72f7f/Perseus-Computing-LLC/kibisis"
---

# Kibisis

**Local, encrypted memory for AI agents.** Kibisis keeps what an agent learns on your own machine, decides what comes back, makes forgetting stick and lets one writer in at a time.

Kibisis is one of the three [Telarch](https://telarch.ai) libraries from [Perseus Computing LLC](https://perseuscomputing.com). [Harpe](https://github.com/Perseus-Computing-LLC/harpe) decides what goes into each model call, and [Argus](https://github.com/Perseus-Computing-LLC/argus) keeps a tamper-evident record of what the agent did. Each one works on its own.

## Why

An agent that runs for hours learns things worth keeping: decisions, preferences, facts about the code it works on. In a plain file, anyone who copies the file can read them. In a hosted service, they leave your machine. And with no rules for what comes back, a memory that was wrong, unreviewed or deliberately forgotten can return in the next prompt. Kibisis keeps agent memory local, encrypted and deliberate.
