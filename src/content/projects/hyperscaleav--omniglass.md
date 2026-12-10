---
repo: "hyperscaleav/omniglass"
name: "omniglass"
description: "Monitor integrated systems like never before."
readmeQualityOk: true
url: "https://github.com/hyperscaleav/omniglass"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [75, 20]
stars: 6
forks: 1
openIssues: 609
closedIssues: 1683
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-06-11T18:11:42Z"
lastCommitAt: "2026-12-10T17:33:20Z"
lastReleaseAt: "2026-11-27T03:24:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 95
undervaluedScore: 55
maintainers: ["hyperscale-agent[bot]", "dependabot[bot]", "fullmetal-fred"]
openGraphImageUrl: "https://opengraph.githubassets.com/c5d3deeb0b94857f1f4ab35c2ca8cbebf5fd6e420c409be4ab4bea2b10907819/hyperscaleav/omniglass"
---

# Omniglass

**Omniglass is an open observability and control plane for AV and IT fleets, and a
place to learn how one is built.** It is a single Go binary over a BYO PostgreSQL
database: collect telemetry from devices, type it into owned properties, model health
across systems and locations, alarm on it, and act.

It is two things at once, on purpose:

- **A working tool.** Run it, point it at your fleet, and operate.
- **A learning tool.** The same binary serves an interactive docs and concept site at
  `/docs`. Concepts and data flows are taught *in the product*, against real or
  simulated data, not just described in a wiki.

> **Caution**
>
> **Pre-production software. Do not use it in production yet.** Omniglass has not
> reached 1.0. Until it does, breaking changes can land in any release, at any time,
> without notice.
>
> It is built in the open, one vertical slice at a time. The docs at
> [docs.omniglass.hyperscaleav.com](https://docs.omniglass.hyperscaleav.com) describe what is
> built today, and the plans live in the GitHub epics.
