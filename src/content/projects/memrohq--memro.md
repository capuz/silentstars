---
repo: "memrohq/memro"
name: "memro"
description: "Multi-agent coordination infrastructure with long term shared memory, resource management, conflict prevention and controlled integration."
readmeQualityOk: true
url: "https://github.com/memrohq/memro"
homepage: "https://memro.co"
language: "Go"
languages: ["Go", "JavaScript"]
languagePcts: [51, 35]
topics: ["agents", "ai-memory", "llm", "mcp", "pgvector", "claude-code", "cursor", "knowledge-graph", "long-term-memory", "agent-coordination"]
stars: 36
forks: 9
openIssues: 43
closedIssues: 49
watchers: 1
contributors: 7
recentReleases: 10
createdAt: "2026-10-18T18:14:01Z"
lastCommitAt: "2026-12-27T10:30:18Z"
lastReleaseAt: "2026-12-22T23:02:49Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded", "release_machine"]
healthScore: 90
undervaluedScore: 45
maintainers: ["memrohq", "subal235", "surajbain"]
openGraphImageUrl: "https://opengraph.githubassets.com/e1b07b44ee1e5017b86ef93fb5ebf9015923095beebb7c1383eae8e13120e51f/memrohq/memro"
fundingLinks: ["GITHUB:https://github.com/memrohq", "BUY_ME_A_COFFEE:https://buymeacoffee.com/memro.co"]
discussionCount: 1
---

**Memro is long-term memory and coordination for coding agents.** Run more than one coding agent and they work blind. They edit the same file, redo work another agent finished, and forget what was decided in the last session or in another tool. **Memro gives them one memory, one set of rules and one board**, so they work like a team, on one laptop or across a whole team in different cities.

| | Without Memro | With Memro |
|---|---|---|
| **Memory** | Each tool starts from zero | A decision made in Claude Code is recalled in Cursor tomorrow |
| **Coordination** | Two agents edit the same file; one overwrites the other | The second agent waits, and is told who holds the file |
| **Memory** | "Never commit to main" is repeated in every chat | Said once, shown to every agent at every prompt |
| **Coordination** | You switch terminals to see who needs you | One board shows every agent on every machine |

## How it works

`npx memro-cli connect` adds two things to each tool: an MCP server with `remember` and `recall`, and hooks that run on every prompt and edit. The first gives agents one memory; the second keeps them out of each other's way.
