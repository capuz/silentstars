---
repo: "jmmana/sqlguardllm"
name: "sqlguardllm"
description: "Policy-based SQL firewall for LLM agents and Text-to-SQL. Validates and rewrites generated SQL before execution. Includes a read-only MCP server."
readmeQualityOk: true
url: "https://github.com/jmmana/sqlguardllm"
homepage: "https://jmmana.github.io/sqlguardllm/"
language: "Python"
languages: ["Python"]
languagePcts: [72]
topics: ["ai-agents", "ai-safety", "database", "guardrails", "llm", "llm-security", "mcp", "nl2sql", "prompt-injection", "python"]
stars: 19
forks: 1
openIssues: 11
closedIssues: 96
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-25T20:40:00Z"
lastCommitAt: "2026-12-01T23:55:03Z"
lastReleaseAt: "2026-11-27T03:46:02Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 54
maintainers: ["jmmana"]
openGraphImageUrl: "https://opengraph.githubassets.com/494a4d62a0774ddac99b0c576bb0ac1355cdf4fef34671c4be7fae64ba23315d/jmmana/sqlguardllm"
discussionCount: 2
---

### The SQL firewall for LLM apps and agents.

Your model writes SQL. **sqlguardllm** decides on the syntax tree, not on the text, so it can only read what it may read: one read-only statement, allowlisted tables and columns, per-user row filters and a row limit, in 30+ dialects. Writes, stored procedures and untrusted data are opt-in and controlled.

**English** · [Español](https://github.com/jmmana/sqlguardllm/blob/HEAD/README.es.md)

**[Docs](https://jmmana.github.io/sqlguardllm/)** · **[Playground](https://jmmana.github.io/sqlguardllm/playground/)** · **[Break it: the challenge](https://jmmana.github.io/sqlguardllm/playground/challenge/)** · **[MCP server](https://github.com/jmmana/sqlguardllm/blob/HEAD/docs/MCP.md)** · **[Benchmark](https://github.com/jmmana/sqlguardllm/blob/HEAD/docs/BENCHMARK.md)** · **[Threat model](https://github.com/jmmana/sqlguardllm/blob/HEAD/docs/THREAT_MODEL.md)**
