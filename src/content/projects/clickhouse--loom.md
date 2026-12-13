---
repo: "ClickHouse/loom"
name: "loom"
description: "Shared long-term memory, document search and a code index for AI agents, linked to your code. Memories point at the files and symbols they're about and surface when an agent edits them. MCP server, Claude Code and Codex plugins, SDKs. Self-hosted on ClickHouse."
readmeQualityOk: true
url: "https://github.com/ClickHouse/loom"
homepage: "https://loom.clickhouse.com/docs"
language: "Python"
languages: ["Python"]
languagePcts: [79]
topics: ["agent-memory", "ai-agents", "code-search", "knowledge-base", "code-intelligence", "claude-code", "codex", "long-term-memory", "document-search", "multi-agent"]
stars: 322
forks: 74
openIssues: 113
closedIssues: 195
watchers: 2
contributors: 177
recentReleases: 8
createdAt: "2026-10-08T12:50:03Z"
lastCommitAt: "2026-12-13T18:19:54Z"
lastReleaseAt: "2026-12-03T19:22:25Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "release_machine"]
healthScore: 92
undervaluedScore: 31
maintainers: ["zlareb1", "aniketbhoir-git", "l0K1ngg"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1410331061/bf7d54c1-c1de-4d9f-9a5a-99beb66faf2d"
discussionCount: 2
---

Lessons follow refactors and are flagged when the code changes.<br>
  The knowledge factory for software factories.

  
  English · <a href="./i18n/zh-CN/README.md">简体中文</a> · <a href="./i18n/ja/README.md">日本語</a> · <a href="./i18n/ko/README.md">한국어</a> · <a href="./i18n/pt-BR/README.md">Português (Brasil)</a> · <a href="./i18n/es/README.md">Español</a>
  

ClickHouse Loom is an open-source, self-hosted memory server that a team's coding agents share. A lesson that names a function or file is linked to that code.

A coding agent does not carry one session's lessons into the next unless they were
stored. A note kept apart from the code stays as written when its function is renamed
or rewritten.

A read whose text still names the old function carries where that code is now:
``(code moved: `reader::fetch_rows` is now `reader::load_rows` at src/reader.py:12-40)``.
[Memory linked to code](https://loom.clickhouse.com/docs/use-cases/memory-linked-to-code)
