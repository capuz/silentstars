---
repo: "dodo-labs-ai/apive"
name: "apive"
description: "Give every agent your team's brain on day one. The memory layer for AI agents. Everything your team knows. Cited, and always up to date."
readmeQualityOk: true
url: "https://github.com/dodo-labs-ai/apive"
homepage: "https://apive.dev"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [78, 22]
topics: ["agent-memory", "claude-code", "codex", "knowledge-base", "llm", "mcp", "mcp-server", "rag"]
stars: 92
forks: 1
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-26T15:48:37Z"
lastCommitAt: "2026-12-27T12:46:47Z"
lastReleaseAt: "2026-12-07T01:41:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 37
maintainers: ["dodoman-sun"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1434595031/ea9d6c8f-0e33-4105-8796-a90fe662fcae"
discussionCount: 2
---

**Give every agent your team's knowledge on day one.**

Search for AI agents over everything your team writes down. Your docs,
tickets and chat, synced ahead of time, searchable over MCP, and cited back
to the source.

  The open-source edition runs on your machine. The <b>Team Cloud Edition</b> is on the way:
  we host it and provide the models, and it adds Memory, the short, cited facts
  a model keeps current as your sources change.

## Why Apive

- **Brings your team's wiki, tickets and chat to your coding agents.** On its
  own, a coding agent sees only the local checkout. Apive syncs sources such as
  Confluence, Jira and Teams ahead of time and indexes them in one place, so
  agents search that index instead of querying each tool. New sources plug into
  the same
  [connector interface](https://github.com/dodo-labs-ai/apive/blob/main/docs/architecture.md#adding-a-source),
  so the list can keep growing.
- **Gives agents passages, not documents that blow up their context.** Each
  document is split into source passages. Agents search them over MCP by
  keyword, and by meaning if you add an embedding model, and get the best
  passages with a link to the source.
