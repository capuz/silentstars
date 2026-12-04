---
repo: "xabierlameiro/next-leak"
name: "next-leak"
description: "Find out whether your Next.js app actually leaks memory - how much, on which route, and whose fault it is."
readmeQualityOk: true
url: "https://github.com/xabierlameiro/next-leak"
homepage: "https://xabierlameiro.com/next-leak"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["devtools", "heap-snapshot", "memory-leak", "nextjs", "nodejs", "performance"]
stars: 16
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-21T12:35:25Z"
lastCommitAt: "2026-12-04T19:52:32Z"
lastReleaseAt: "2026-07-26T03:36:45Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 49
maintainers: ["xabierlameiro", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0935d9674feea463d181b2a4155e6ea58f8c81efff305ad8e41b97d7bb66a616/xabierlameiro/next-leak"
---

# <img src="https://raw.githubusercontent.com/xabierlameiro/next-leak/main/docs/logo.svg" width="36" height="36" align="top" alt=""> next-leak

> Find out whether your Next.js app actually leaks memory — how much, on which route, and whose fault it is.

```
$ npx next-leak . --quick

  ✖ /api/heap  leak  (+4.70 MB/1000 req)
    heap 28.7 → 40.3 → 59.0 → 75.8 → 75.9 → 101.2 → 101.2 → 139.0 → 139.0 MB
      ↳ grown [object] Array 112.5 MB — TimeoutsManager#object[.resources]
        <- system / Context#object[.timeoutsManager] <- destroy#closure[.context]
        <- ResourceManager#object[.properties] <- IntervalsManager#object[.map]

  ✔ /            stable  (+0.02 MB/1000 req)  heap 40.9 → 35.3 → 35.3 → 35.4 MB
  ✔ /convenio    stable  (+0.02 MB/1000 req)  heap 36.3 → 37.0 → 37.1 → 37.1 MB
```

That first line is a real run against the reproduction for
[vercel/next.js#95094](https://github.com/vercel/next.js/issues/95094): the
sandbox's `TimeoutsManager` never released timeout ids from middleware.
next-leak found the growth, the retaining object and the chain that holds it —
without being told what to look for. Next.js 16.3.0 has since fixed it.
