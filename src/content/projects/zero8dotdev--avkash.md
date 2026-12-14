---
repo: "zero8dotdev/avkash"
name: "avkash"
description: "Open-core HR API — self-hostable leave, attendance, people, and org management with fine-grained access control. Bun + Hono + Drizzle + OpenFGA."
readmeQualityOk: true
url: "https://github.com/zero8dotdev/avkash"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [89]
topics: ["employee-management", "hr", "hr-management", "india", "leave-management", "open-source", "slack", "typescript", "attendance", "bun"]
stars: 24
forks: 3
openIssues: 28
closedIssues: 57
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2024-03-23T09:58:34Z"
lastCommitAt: "2026-12-14T09:42:07Z"
lastReleaseAt: "2026-06-15T11:08:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 33
maintainers: ["ashu17706"]
openGraphImageUrl: "https://opengraph.githubassets.com/51b86eddba27f45fb7f58a93c78d8052db41957570e7424cae08d58102dcf995/zero8dotdev/avkash"
---

# Avkash

**The HR backend for companies that don't run Monday to Friday.**

Open-source (AGPL-3.0) API for leave, attendance, and people data — built for night shifts,
alternate-week Saturdays, probation, and plants that run on different rules from head office.

> **v2.0.0 — June 2026.** Complete rewrite: Bun + Hono + Drizzle + OpenFGA. API-only; the hosted UI is
> [Avkash Cloud](#open-core-vs-cloud). v1 (Next.js) is preserved on the [`v1`](https://github.com/zero8dotdev/avkash/blob/HEAD/../../tree/v1) tag.

---

## The problem

Most HR software assumes everyone works 9 to 6, Monday to Friday, in one office, on one holiday calendar.
Everyone else is an exception handled in a spreadsheet.

In a company with a plant, a warehouse, or a shift floor, the exceptions are the workforce. Avkash models
them as first-class rules instead.

## Three rules Avkash gets right

**1. The night shift that ends tomorrow.**
A 22:00–06:00 shift is one shift, not two broken days. Punches pair across midnight, late and early are
judged against that shift, and a half-day leave on it splits at 02:00 — not at noon.
