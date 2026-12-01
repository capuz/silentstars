---
repo: "fyrr-ai/fyrr"
name: "fyrr"
description: "Blazing-fast, serverless context layer for software factories and AI agents. No database. Just a bucket."
readmeQualityOk: true
url: "https://github.com/fyrr-ai/fyrr"
homepage: "https://fyrr.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [75]
topics: ["ai-agents", "hybrid-search", "lance", "mcp", "permissions", "rag", "rust", "s3", "search", "coding-agents"]
stars: 14
forks: 0
openIssues: 27
closedIssues: 174
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-11-15T16:04:21Z"
lastCommitAt: "2026-12-01T10:56:18Z"
lastReleaseAt: "2026-11-18T10:13:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 97
undervaluedScore: 51
maintainers: ["tomsej", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b759ce3afb65927fe6eddc812f8c52d3a1a5d9e021a82266277ed6b9b5e21eb/fyrr-ai/fyrr"
---

> **Pre-1.0.** Cloud connectors are tested against synthetic APIs only.

## For coding agents

**Coding agents know your code. fyrr gives them everything else.** An agent
that writes code on its own sees only the repository. It does not know why
the ticket exists, what the team agreed in chat or what was already tried.
fyrr lets it look that up.

- **Understand: it reads the ticket and the discussion first.** Before it
  writes code, the agent searches your tickets, chats, pull requests and docs
  for what was asked, agreed and already tried
  ([MCP tools](https://github.com/fyrr-ai/fyrr/blob/HEAD/docs/mcp-tools.md)).
- **Scale: run as many agents as you like.** Every agent searches the same
  index straight from your S3 bucket. There is no server to grow when you add
  more agents ([topology](https://github.com/fyrr-ai/fyrr/blob/HEAD/docs/deployment.md#topology)).
- **Protect: each agent sees only what it needs.** Let bug-fixing agents read
  engineering docs and nothing else. If a malicious issue tricks one into
  looking for salaries, it finds nothing ([security](https://github.com/fyrr-ai/fyrr/blob/HEAD/docs/security.md)).
