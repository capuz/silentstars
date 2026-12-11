---
repo: "berkmancenter/nextspace"
name: "nextspace"
description: "NextSpace enlivens gatherings where people come together to learn, collaborate, and build consensus."
readmeQualityOk: true
url: "https://github.com/berkmancenter/nextspace"
homepage: "https://berkmancenter.github.io/nextspace/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 5
forks: 2
openIssues: 56
closedIssues: 58
watchers: 2
contributors: 8
recentReleases: 0
createdAt: "2025-11-25T21:10:38Z"
lastCommitAt: "2026-12-11T18:54:02Z"
lastReleaseAt: "2025-12-22T22:01:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 78
maintainers: ["cbj0hns0n", "jencompgeek", "bmiller59"]
openGraphImageUrl: "https://opengraph.githubassets.com/6ee0b0958bb160f2a9e63d124fe46343c7d2fe39b4e91d65f96e52e57f74e06c/berkmancenter/nextspace"
---

# About NextSpace

This repo is for the NextSpace frontend. It uses React, Typescript, and [Next.js](https://nextjs.org/). Production is hosted on [Vercel](https://vercel.com/frameworks/nextjs). For more info on the NextSpace backend, check out [LLM Engine](https://github.com/berkmancenter/llm_engine).

## Authentication

NextSpace uses a hybrid authentication model that supports both anonymous participation and authenticated administrative access.

### Authentication Types

**Guest (authType="guest")**

- Automatically created when users visit most pages
- Assigned a pseudonym (e.g., "Gentle Deer", "Brave Fox") for participation in conversations
- No login required - sessions are created automatically in the background
- Can access public pages and participate in events
- Session persists via encrypted cookie for 30 days

**Admin (authType="admin")**

- Requires explicit login with username and password via `/login`
- Full access to administrative routes (`/admin/*`)
- Can create and manage events, configure agents, view analytics
- Non-admin users attempting to access `/admin` routes are redirected to signup

**User (authType="user")**
