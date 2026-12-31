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
stars: 34
forks: 3
openIssues: 3
closedIssues: 13
watchers: 0
contributors: 5
recentReleases: 6
createdAt: "2026-04-22T03:34:11Z"
lastCommitAt: "2026-12-31T00:10:29Z"
lastReleaseAt: "2026-12-27T03:24:43Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 54
maintainers: ["masondelan", "dependabot[bot]", "Daronely"]
openGraphImageUrl: "https://opengraph.githubassets.com/44a0299b28c0c0c019187a3c18e22d490d9258b37426d050658ed562ea1098e0/masondelan/selvedge"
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

The [official MCP Registry identifier](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.masondelan%2Fselvedge/versions/latest) is `io.github.masondelan/selvedge`, and the PyPI package is `selvedge`.
With uv installed, the unpinned local stdio launcher is `uvx --from selvedge selvedge-server`.
See the [FAQ](https://selvedge.sh/project/faq/) for package identity and connection details.
