---
repo: "jwvanderstam/LocalChat"
name: "LocalChat"
description: "local chat application"
readmeQualityOk: true
url: "https://github.com/jwvanderstam/LocalChat"
language: "Python"
languages: ["Python"]
languagePcts: [84]
stars: 7
forks: 2
openIssues: 0
closedIssues: 14
watchers: 0
contributors: 3
recentReleases: 7
createdAt: "2025-12-28T00:15:48Z"
lastCommitAt: "2026-12-03T09:06:51Z"
lastReleaseAt: "2026-11-25T08:36:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 85
maintainers: ["jwvanderstam", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a8919d042bf389f155b21f8798f20f0a472cca7dda8e26f8ffb130d431f17fac/jwvanderstam/LocalChat"
discussionCount: 3
postedAt: "2026-11-30T14:26:13.044Z"
---

# LocalChat

Chat with your own documents, using a language model that runs on your own hardware.

Upload PDF, Word, PowerPoint, Excel, text, Markdown, email (`.eml`), source code (`.py`,
`.js`, `.ts`) or images. LocalChat chunks and embeds them into PostgreSQL with pgvector and
answers from what it retrieves, with citations. Nothing leaves the machine unless you turn
on web search.

**What it is for.** A single-node, self-hosted appliance for a small team, up to 25 users
([ADR-1](https://github.com/jwvanderstam/LocalChat/blob/HEAD/docs/ADR.md)). Multi-tenant SaaS and horizontal scaling are out of scope: a second
replica silently breaks caching and rate limiting.

**Status: hardened beta.** Two external audits (September and October 2026) and a
separate security review found real defects, some reachable by any signed-in user. Every
finding is fixed, each with a regression test; the risks knowingly accepted are listed in
[SECURITY.md](https://github.com/jwvanderstam/LocalChat/blob/HEAD/SECURITY.md). Read it before you put LocalChat in front of people you do not
already trust.

---

## Quick start

You need Docker with Compose. A GPU helps but is not required.
