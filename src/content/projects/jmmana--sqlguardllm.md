---
repo: "jmmana/sqlguardllm"
name: "sqlguardllm"
description: "Policy-based SQL firewall for LLM agents and Text-to-SQL. Validates and rewrites generated SQL before execution. Includes a read-only MCP server."
readmeQualityOk: true
url: "https://github.com/jmmana/sqlguardllm"
homepage: "https://jmmana.github.io/sqlguardllm/"
language: "Python"
languages: ["Python"]
languagePcts: [81]
topics: ["ai-agents", "ai-safety", "database", "guardrails", "llm", "llm-security", "mcp", "nl2sql", "prompt-injection", "python"]
stars: 31
forks: 2
openIssues: 1
closedIssues: 126
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-25T20:40:00Z"
lastCommitAt: "2026-12-28T16:14:09Z"
lastReleaseAt: "2026-11-27T03:46:02Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 99
undervaluedScore: 50
maintainers: ["jmmana"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1472316445/d66715df-b6da-4ec6-86c2-083149fb50d4"
fundingLinks: ["GITHUB:https://github.com/jmmana"]
discussionCount: 2
---

### The SQL firewall for LLM apps and agents.

Your model writes SQL. **sqlguardllm** decides on the syntax tree, not on the text, so it can only read what it may read: one read-only statement, allowlisted tables and columns, per-user row filters and a row limit, in 30+ dialects. Writes, stored procedures and untrusted data are opt-in and controlled.

**English** · [Español](https://github.com/jmmana/sqlguardllm/blob/HEAD/README.es.md)

**[Docs](https://jmmana.github.io/sqlguardllm/)** · **[Playground](https://jmmana.github.io/sqlguardllm/playground/)** · **[Break it: the challenge](https://jmmana.github.io/sqlguardllm/playground/challenge/)** · **[MCP server](https://github.com/jmmana/sqlguardllm/blob/HEAD/docs/MCP.md)** · **[Benchmark](https://github.com/jmmana/sqlguardllm/blob/HEAD/docs/BENCHMARK.md)** · **[Threat model](https://github.com/jmmana/sqlguardllm/blob/HEAD/docs/THREAT_MODEL.md)** · **[Drawerrr challenge report](https://github.com/jmmana/sqlguardllm/blob/HEAD/docs/DRAWERRR_CHALLENGE.md)**
