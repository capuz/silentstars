---
repo: "ClickHouse/loom"
name: "loom"
description: "The context plane for coding agents: memory, code and docs linked on one self-hosted server. Lessons follow your code and get flagged when it changes."
readmeQualityOk: true
url: "https://github.com/ClickHouse/loom"
homepage: "https://loom.clickhouse.com/docs"
language: "Python"
languages: ["Python"]
languagePcts: [82]
topics: ["agent-memory", "code-search", "knowledge-base", "code-intelligence", "claude-code", "codex", "long-term-memory", "document-search", "multi-agent", "self-hosted"]
stars: 404
forks: 100
openIssues: 166
closedIssues: 386
watchers: 2
contributors: 193
recentReleases: 8
createdAt: "2026-10-08T12:50:03Z"
lastCommitAt: "2026-12-27T16:39:58Z"
lastReleaseAt: "2026-12-03T19:22:25Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "release_machine"]
healthScore: 93
undervaluedScore: 30
maintainers: ["zlareb1", "KaloyanNaumov", "HaseebUllahButt"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1410331061/bf7d54c1-c1de-4d9f-9a5a-99beb66faf2d"
discussionCount: 9
---

Persistent, symbol-linked memory and code intelligence for Claude Code, Codex, Cursor, and any MCP client.<br>
  Lessons follow refactors and are flagged automatically when code changes — alongside a code index, docs, decisions, and run history.

  
  English · <a href="./i18n/zh-CN/README.md">简体中文</a> · <a href="./i18n/ja/README.md">日本語</a> · <a href="./i18n/ko/README.md">한국어</a> · <a href="./i18n/pt-BR/README.md">Português (Brasil)</a> · <a href="./i18n/es/README.md">Español</a>
  

> **This is not an officially supported ClickHouse product.** [Details](#support)

ClickHouse Loom is an open-source, self-hosted context plane for coding agents: persistent, symbol-linked memory with automatic stale-memory detection tied to AST and code changes, plus a code index, document search, decision records, and run history on one server. Run it locally with no Docker via [Loom Lite](https://github.com/ClickHouse/loom/blob/HEAD/docs/architecture/loom-lite.md) (embedded chDB and embedded Keeper), or self-host for a team on Docker or Kubernetes. A lesson that names a function or file is linked to that code.
