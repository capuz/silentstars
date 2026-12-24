---
repo: "jwvanderstam/LocalChat"
name: "LocalChat"
description: "local chat application"
readmeQualityOk: true
url: "https://github.com/jwvanderstam/LocalChat"
language: "Python"
languages: ["Python"]
languagePcts: [83]
stars: 7
forks: 2
openIssues: 0
closedIssues: 14
watchers: 0
contributors: 3
recentReleases: 9
createdAt: "2025-12-28T00:15:48Z"
lastCommitAt: "2026-12-24T10:36:59Z"
lastReleaseAt: "2026-12-20T15:56:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 86
maintainers: ["jwvanderstam", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a8919d042bf389f155b21f8798f20f0a472cca7dda8e26f8ffb130d431f17fac/jwvanderstam/LocalChat"
discussionCount: 3
postedAt: "2026-11-30T14:26:13.044Z"
---

# LocalChat

Chat with your own documents, using a language model that runs on your own hardware.

Upload PDF, Word, PowerPoint, Excel, text, Markdown, email (`.eml`), source code (`.py`,
`.js`, `.ts`) or images. LocalChat chunks and embeds them into PostgreSQL with pgvector and
answers from what it retrieves, with citations. Your documents and questions stay on
the machine unless you connect something outside it: web search, a cloud model or assistant,
a bot, or an outside judge for test answers.

**What it is for.** A single-node, self-hosted appliance for a small team, up to 25 users
([ADR-1](https://github.com/jwvanderstam/LocalChat/blob/HEAD/docs/ADR.md)). Multi-tenant SaaS and horizontal scaling are out of scope: a second
replica silently breaks caching and rate limiting.
