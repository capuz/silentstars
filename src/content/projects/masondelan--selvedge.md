---
repo: "masondelan/selvedge"
name: "selvedge"
description: "Persistent decision memory for AI agents: rationale, rejected approaches, and entity history. Connect any compatible agent through local MCP or the CLI."
readmeQualityOk: true
url: "https://github.com/masondelan/selvedge"
homepage: "https://selvedge.sh"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["agent-memory", "agent-trace", "ai-agent-reasoning", "ai-agents", "ai-code-provenance", "ai-codebase-memory", "ai-coding", "codebase-change-tracking", "decision-memory", "developer-tools"]
stars: 28
forks: 1
openIssues: 3
closedIssues: 11
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-04-22T03:34:11Z"
lastCommitAt: "2026-12-05T21:57:02Z"
lastReleaseAt: "2026-06-17T03:54:28Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 92
undervaluedScore: 47
maintainers: ["masondelan", "dependabot[bot]", "maintainer"]
openGraphImageUrl: "https://opengraph.githubassets.com/b40f7da1abb9616e67e83a05681acff855e9fddb25deaa2ec1a284a7c574ba45/masondelan/selvedge"
discussionCount: 7
promoted: true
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

**Try a changed decision.** The [Decision Lab](https://github.com/masondelan/selvedge/blob/HEAD/examples/decision-lab) lets you
check whether a changed export requirement is implemented without breaking
existing behavior. The basic exercise runs offline.
