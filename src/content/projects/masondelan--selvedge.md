---
repo: "masondelan/selvedge"
name: "selvedge"
description: "Persistent decision memory for AI agents: rationale, rejected approaches, and entity history. Connect any compatible agent through local MCP or the CLI."
readmeQualityOk: true
url: "https://github.com/masondelan/selvedge"
homepage: "https://selvedge.sh"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["agent-memory", "agent-trace", "ai-agent-reasoning", "ai-agents", "ai-code-provenance", "ai-codebase-memory", "ai-coding", "codebase-change-tracking", "decision-memory", "developer-tools"]
stars: 33
forks: 3
openIssues: 3
closedIssues: 13
watchers: 0
contributors: 5
recentReleases: 7
createdAt: "2026-04-22T03:34:11Z"
lastCommitAt: "2026-12-30T02:57:42Z"
lastReleaseAt: "2026-12-27T03:24:43Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 54
maintainers: ["masondelan", "dependabot[bot]", "Daronely"]
openGraphImageUrl: "https://opengraph.githubassets.com/5043a5be81da3a4e194af7d84d3d1d73d6daca685dfe355588aa4d69a0313a5f/masondelan/selvedge"
discussionCount: 10
postedAt: "2026-11-14T22:12:08.760Z"
---

&nbsp;·&nbsp;
  &nbsp;·&nbsp;
  &nbsp;·&nbsp;

**Persistent decision memory for AI agents.**

Save why you chose an approach, what you rejected, and what would change your
mind. Retrieve that context in the next coding session, using a function,
database column, API route or dependency as the lookup key.

Selvedge is for anyone using a compatible agent. Connect through local MCP
over stdio, or use the CLI from an agent with shell access. Decisions stay in
the same SQLite store in `.selvedge/` when you switch tools.
No hosted account is required; core storage and retrieval make no LLM calls.

**See what survives a restart.** In the synthetic `selvedge demo --mcp` run,
Selvedge saves a decision rejecting plaintext API-key storage in `users.api_key`,
then retrieves the same reason from a fresh local MCP server process. Excerpt:

```text
One decision. Two local MCP server processes.
[…]
PASS · rejected · confidence: exact
```
