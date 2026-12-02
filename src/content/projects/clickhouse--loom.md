---
repo: "ClickHouse/loom"
name: "loom"
description: "Shared long-term memory, document search and a code index for AI agents, linked to your code. Memories point at the files and symbols they're about and surface when an agent edits them. MCP server, Claude Code and Codex plugins, SDKs. Self-hosted on ClickHouse."
readmeQualityOk: true
url: "https://github.com/ClickHouse/loom"
homepage: "https://loom.clickhouse.com/docs"
language: "Python"
languages: ["Python"]
languagePcts: [80]
topics: ["agent-memory", "ai-agents", "code-search", "knowledge-base", "code-intelligence", "claude-code", "codex", "long-term-memory", "document-search", "multi-agent"]
stars: 262
forks: 47
openIssues: 80
closedIssues: 105
watchers: 1
contributors: 163
recentReleases: 6
createdAt: "2026-10-08T12:50:03Z"
lastCommitAt: "2026-12-02T09:30:07Z"
lastReleaseAt: "2026-11-20T15:53:19Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "release_machine"]
healthScore: 90
undervaluedScore: 31
maintainers: ["zlareb1", "KaloyanNaumov", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1410331061/bf7d54c1-c1de-4d9f-9a5a-99beb66faf2d"
discussionCount: 2
---

For Claude Code, Codex, Cursor and your own agents.

  
  English · <a href="./i18n/zh-CN/README.md">简体中文</a> · <a href="./i18n/ja/README.md">日本語</a> · <a href="./i18n/ko/README.md">한국어</a> · <a href="./i18n/pt-BR/README.md">Português (Brasil)</a> · <a href="./i18n/es/README.md">Español</a>
  

Loom is an open-source, self-hosted MCP server that gives your agents long-term, shared
memory: what one agent learns in a session, the next agent or tool can find.
In an authenticated team deployment, each agent uses a token scoped to namespaces and
read or write roles. [Check shared memory and denied access](https://github.com/ClickHouse/loom/blob/HEAD/docs/getting-started/connect-a-coding-agent.md#share-a-team-namespace-with-separate-credentials).
