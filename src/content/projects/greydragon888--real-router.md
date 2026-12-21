---
repo: "greydragon888/real-router"
name: "real-router"
description: "A real router. Just routing, nothing else."
readmeQualityOk: true
url: "https://github.com/greydragon888/real-router"
homepage: "https://github.com/greydragon888/real-router/wiki"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [88]
topics: ["framework-agnostic", "monorepo", "react", "router", "routing", "state-machine", "typescript", "universal"]
stars: 14
forks: 3
openIssues: 87
closedIssues: 1343
watchers: 0
contributors: 52
recentReleases: 0
createdAt: "2025-11-01T17:28:01Z"
lastCommitAt: "2026-12-21T11:00:16Z"
lastReleaseAt: "2026-01-24T06:12:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 75
maintainers: ["greydragon888", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/bc5683df6eea3401a87ba85a6c50e765959c2b1fb5dd11e56f5f9a88f44bf971/greydragon888/real-router"
fundingLinks: ["KO_FI:https://ko-fi.com/greydragon888"]
discussionCount: 0
---

# Real-Router

---

Every router you know maps URLs to **components**. Real-Router maps URLs to **data**.

```
React Router:     URL  →  <Component />             (router decides the view)
Vue Router:       URL  →  component: View           (router decides the view)
TanStack Router:  URL  →  component + loader + head (router decides view + data)
Real-Router:      URL  →  { name, params, search }  (you decide what to do)
```

**The router tells you where. You decide what.**

This is not a minor API difference — it's a fundamentally different architecture.\
The router is a **lifecycle manager**, not a data layer.\
It tells you when transitions happen; what to do with that — render a page, load data, track analytics, or ignore it entirely — is your decision.

> Built from scratch with TypeScript-first design. Independent project inspired by [router5](https://github.com/router5/router5)'s declarative philosophy, not a fork.
