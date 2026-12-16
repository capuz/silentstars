---
repo: "Tendo33/IdeaGo"
name: "IdeaGo"
description: "AI-powered competitor research engine for startup ideas."
readmeQualityOk: true
url: "https://github.com/Tendo33/IdeaGo"
homepage: "https://ideago.cc"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [74, 26]
topics: ["ideas", "saas"]
stars: 47
forks: 10
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-02-22T03:11:01Z"
lastCommitAt: "2026-12-16T08:34:22Z"
lastReleaseAt: "2026-03-12T06:50:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 34
maintainers: ["Tendo33", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/69e60a5afd4728887cb1a11b56d7e6885f74416e14946b7b73914c6163a2dc44/Tendo33/IdeaGo"
---

> **Note**
>
> This README describes the `main` branch — the anonymous, personal-deployment edition of IdeaGo. It runs the same Source Intelligence V2 analysis engine as `saas`, while intentionally excluding login, user profiles, Supabase, admin APIs, and billing/pricing UI. Switch to the `saas` branch if you need the hosted commercial product.

## Highlights

- **Decision-First Report Contract** — Every report follows an explicit eight-section sequence (`recommendation`, `why-now`, `pain`, `commercial`, `whitespace`, `competitors`, `evidence`, `confidence`) aligned one-to-one with `SectionNav`.
- **Six-Source Live Intelligence** — Queries six complementary platforms with fixed analytical roles — Tavily, Reddit, GitHub, Hacker News, App Store, and Product Hunt — orchestrated per app-type profile.
- **Streaming SSE With Polling Fallback** — Idea submission moves through a transient `/reports/new` handoff and streams stage progress over SSE, automatically falling back to `/api/v1/reports/{id}/status` if reconnects exhaust.
