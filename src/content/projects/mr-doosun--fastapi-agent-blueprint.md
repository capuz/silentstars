---
repo: "Mr-DooSun/fastapi-agent-blueprint"
name: "fastapi-agent-blueprint"
description: "FastAPI backend template: API, worker and admin UI on one service layer, a RAG example, and shared rules for Claude Code and Codex, partly checked in CI."
readmeQualityOk: true
url: "https://github.com/Mr-DooSun/fastapi-agent-blueprint"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["backend-template", "claude-code", "fastapi", "fastapi-template", "python", "sqlalchemy", "rag", "codex", "pydantic-ai", "taskiq"]
stars: 32
forks: 14
openIssues: 13
closedIssues: 204
watchers: 1
contributors: 13
recentReleases: 0
createdAt: "2026-03-25T08:53:53Z"
lastCommitAt: "2026-12-28T12:15:07Z"
lastReleaseAt: "2026-06-17T04:09:50Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 99
undervaluedScore: 53
maintainers: ["Mr-DooSun", "optsimauth", "kapilrc"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1191447179/5828db31-0e4f-4cb2-8dea-8c8978924206"
discussionCount: 1
---

API, background worker and admin UI around the same business logic,<br>
  with the project's rules written in the repo and key ones checked in CI.

  · <a href="#how-it-compares">Is it a fit?</a>
  · <a href="#contributing">Contribute</a>
  · <a href="https://github.com/Mr-DooSun/fastapi-agent-blueprint/generate">Use this template</a>
  · <a href="docs/README.ko.md">한국어</a>

## What you get

- **One place for business logic.** Each domain has its own folder. Its services
  serve the HTTP API, Taskiq background tasks and NiceGUI admin pages.
- **A local start without infrastructure.** SQLite, in-memory services and stub AI
  models run first. Add PostgreSQL, MySQL, S3, SQS or a real model when you need it.
- **AI features to build on.** A reusable RAG pipeline with citations, a multi-agent
  example, a usage log for AI calls, and an optional MCP server.
- **Rules your coding agent can follow.** Shared instructions and 17 task skills for
  Claude Code and Codex, plus an Antigravity setup. You can also work without AI tools.
