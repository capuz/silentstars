---
repo: "SharedCode/joltrin"
name: "joltrin"
description: "Durable memory and a verification barrier for AI agents, in one embedded Go library."
readmeQualityOk: true
url: "https://github.com/SharedCode/joltrin"
homepage: "https://joltrinhq.com"
language: "Go"
languages: ["Go"]
languagePcts: [77]
topics: ["golang", "ai-agents", "go", "mcp", "model-context-protocol", "agent-safety", "guardrails", "verification"]
stars: 27
forks: 5
openIssues: 0
closedIssues: 8
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2015-04-04T08:22:47Z"
lastCommitAt: "2026-12-05T12:30:34Z"
lastReleaseAt: "2024-01-22T04:50:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "community_hub"]
healthScore: 99
undervaluedScore: 65
maintainers: ["gerardrecinto", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/33399046/a21e87bc-da23-471d-b343-622a54194c67"
discussionCount: 59
---

# Joltrin

**Independent, deterministic verification for AI agent actions.**

[joltrinhq.com](https://joltrinhq.com/) · [Live barrier demo](https://joltrinhq.com/agents/) · [GitHub MCP Registry](https://github.com/mcp/sharedcode/joltrin) · [Private Intent](https://joltrinhq.com/private-intent/) · [Docs](https://joltrinhq.com/docs/) · [Arena](https://joltrinhq.com/arena/)

Joltrin blocks an AI agent's risky step, like dropping a database, until the steps before it are recorded, and tells the agent what to do first. It is an open-source Go library that checks the action against the recorded trace before it commits. The agent proposes. A separate verifier decides, using fixed preconditions and the steps the server has actually recorded. It does not use the agent's claims, its prompt context, its self-evaluation, or its confidence.

**The problem.** An agent can propose a destructive action and report success from its own context. If the same agent also judges the action safe, both judgments can fail for the same reason. That correlated failure is the production risk, and asking the agent to be careful does not remove it.
