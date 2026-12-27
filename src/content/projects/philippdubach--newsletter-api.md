---
repo: "philippdubach/newsletter-api"
name: "newsletter-api"
description: "Cloudflare Workers API for newsletter subscriptions with rate limiting, email validation, and R2 storage integration"
readmeQualityOk: true
url: "https://github.com/philippdubach/newsletter-api"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [52, 45]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-12-29T16:04:12Z"
lastCommitAt: "2026-12-27T16:43:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 64
maintainers: ["philippdubach"]
openGraphImageUrl: "https://opengraph.githubassets.com/0a60a332d2ad6c7d0bed232fe5d5a0c8506259e95f843495d60c35e1d416e584/philippdubach/newsletter-api"
---

# Newsletter API

This repository holds the signup system for the newsletter on [philippdubach.com](https://philippdubach.com). It has two parts:

- `workers/newsletter-api/`: a Cloudflare Worker with a Durable Object.
- `listmonk/`: template overrides for Listmonk, which runs on the Hetzner host `pd-prod`.

The website is in a separate repository. Its `OPERATIONS.md` describes the production host.

| Read this | For |
|---|---|
| `README.md` | What the system does and how to run it |
| `CLAUDE.md` | Rules for coding agents |
| `listmonk/README.md` | The Listmonk template overrides |
| `docs/REFERENCE.md` | Signup challenge rollout, the site form change, coordinator rollback, test design and the subscriber inventory tool |

## How signup works

```text
Site form -> POST /api/subscribe -> SubscriptionCoordinator -> Listmonk -> confirmation email
Email button -> philippdubach.com/?confirm#<id> -> POST /api/confirm -> Listmonk
```
