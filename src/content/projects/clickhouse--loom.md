---
repo: "ClickHouse/loom"
name: "loom"
description: "The context plane for coding agents: memory, code and docs linked on one self-hosted server. Lessons follow your code and get flagged when it changes."
readmeQualityOk: true
url: "https://github.com/ClickHouse/loom"
homepage: "https://loom.clickhouse.com/docs"
language: "Python"
languages: ["Python"]
languagePcts: [79]
topics: ["agent-memory", "code-search", "knowledge-base", "code-intelligence", "claude-code", "codex", "long-term-memory", "document-search", "multi-agent", "self-hosted"]
stars: 334
forks: 78
openIssues: 115
closedIssues: 237
watchers: 2
contributors: 181
recentReleases: 8
createdAt: "2026-10-08T12:50:03Z"
lastCommitAt: "2026-12-17T10:26:40Z"
lastReleaseAt: "2026-12-03T19:22:25Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "release_machine"]
healthScore: 93
undervaluedScore: 31
maintainers: ["zlareb1", "aniketbhoir-git", "KaloyanNaumov"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1410331061/bf7d54c1-c1de-4d9f-9a5a-99beb66faf2d"
discussionCount: 8
---

Lessons follow refactors and are flagged when the code changes.<br>
  The same server holds a code index, documents, decisions, and run history.

  
  English · <a href="./i18n/zh-CN/README.md">简体中文</a> · <a href="./i18n/ja/README.md">日本語</a> · <a href="./i18n/ko/README.md">한국어</a> · <a href="./i18n/pt-BR/README.md">Português (Brasil)</a> · <a href="./i18n/es/README.md">Español</a>
  

> **This is not an officially supported ClickHouse product.** [Details](#support)

ClickHouse Loom is an open-source, self-hosted memory server that a team's coding agents share: memory linked to code, a code index, document search, decision records, and run history. A lesson that names a function or file is linked to that code.

A coding agent does not carry one session's lessons into the next unless they were
stored. A note kept apart from the code stays as written when its function is renamed
or rewritten.

A read whose text still names the old function carries where that code is now:
``(code moved: `reader::fetch_rows` is now `reader::load_rows` at src/reader.py:12-40)``.
[Memory linked to code](https://loom.clickhouse.com/docs/use-cases/memory-linked-to-code)
