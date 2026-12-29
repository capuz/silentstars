---
repo: "Snseam/awesome-agent-memory"
name: "awesome-agent-memory"
description: "Papers, products and benchmarks on long-term memory for LLM agents"
readmeQualityOk: true
url: "https://github.com/Snseam/awesome-agent-memory"
language: "Ruby"
languages: ["Ruby", "Python"]
languagePcts: [60, 40]
topics: ["agent-memory", "agentic-ai", "ai-agents", "artificial-intelligence", "awesome-list", "episodic-memory", "knowledge-graph", "llm", "llm-agents", "long-term-memory"]
stars: 25
forks: 8
openIssues: 8
closedIssues: 7
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-05-19T08:33:57Z"
lastCommitAt: "2026-12-29T08:08:12Z"
lastReleaseAt: "2026-05-20T15:15:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 30
maintainers: ["Snseam", "TerminallyLazy"]
openGraphImageUrl: "https://opengraph.githubassets.com/24c9d923f32fb7c107828111286b9db597d8128b87045ee5ac282fce49ac0a2a/Snseam/awesome-agent-memory"
---

How do LLMs remember you across chats?

## Start with a question

> **“I moved to Berlin. Why does my assistant still suggest restaurants in Paris?”**
>
> Check what the agent saved, what it retrieved and what it used in the answer.

1. **Was the move recorded?** The [memory taxonomy](https://github.com/Snseam/awesome-agent-memory/blob/HEAD/docs/taxonomy.md) explains how a new fact can replace an old one while preserving history.
2. **Which city came back from search?** [Mem0 documents two defaults](https://github.com/Snseam/awesome-agent-memory/blob/HEAD/products/mem0.md#2026-12-platform-search-defaults) for its hosted platform. `search` returns the latest version, while `get` also shows older versions as history.
3. **Did the answer use the right city?** [StaleBench](https://github.com/Snseam/awesome-agent-memory/blob/HEAD/benchmarks/stalebench.md#protocol) tests changing facts. It measures retrieval and the final answer separately.
