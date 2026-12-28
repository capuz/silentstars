---
repo: "Allan-Ngugi-Nganga/sephira"
name: "sephira"
description: "Sephira: memory that belongs to you, not to whichever AI app you are in. Local-first MCP memory server for coding agents, with scopes, OAuth/OIDC consent, an audit chain and sync (Go, SQLite)."
readmeQualityOk: true
url: "https://github.com/Allan-Ngugi-Nganga/sephira"
homepage: "https://ngugi.work/sephira/"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["ai-agents", "antigravity", "claude-code", "codex", "cursor", "golang", "local-first", "mcp", "memory", "oauth2"]
stars: 8
forks: 4
openIssues: 17
closedIssues: 36
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-12-16T11:22:21Z"
lastCommitAt: "2026-12-28T07:58:00Z"
lastReleaseAt: "2026-12-21T12:29:35Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 67
maintainers: ["Allan-Ngugi-Nganga", "dependabot[bot]", "ysfce"]
openGraphImageUrl: "https://opengraph.githubassets.com/01b045e2993ce87c13168a760577b608225603b5e1d9c4e7fdf60e738c608dff/Allan-Ngugi-Nganga/sephira"
discussionCount: 1
---

# sephira

**English** · [简体中文](https://github.com/Allan-Ngugi-Nganga/sephira/blob/HEAD/docs/i18n/README.zh-CN.md) · [日本語](https://github.com/Allan-Ngugi-Nganga/sephira/blob/HEAD/docs/i18n/README.ja.md) · [Español](https://github.com/Allan-Ngugi-Nganga/sephira/blob/HEAD/docs/i18n/README.es.md)

**Memory that belongs to you, not to whichever AI app you are in.**

Every coding agent starts by not knowing you. You re-explain your stack, your
decisions, the brief you gave the other agent this morning, and what each one
learns stays locked inside it. sephira captures the conversations that Claude Code,
Cursor, Codex, Hermes and the rest already write to disk, keeps them in one local
store, and hands any MCP client a scoped slice of it, with an audit trail and a way
to revoke.

Status: **v0.18.1.** Capture, search, facts, consent (OAuth 2.1 + OIDC), negative
context, hosted accounts, sync and forgetting run end to end.

**Website:** <https://ngugi.work/sephira/> · **Hosted provider:** <https://sephira.ngugi.work> See
[What works today](#what-works-today) for what is real and what is still fixture-only.
