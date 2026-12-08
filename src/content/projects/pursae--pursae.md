---
repo: "pursae/pursae"
name: "pursae"
description: "1:1 WordPress clone, rewritten in Go."
readmeQualityOk: true
url: "https://github.com/pursae/pursae"
homepage: "https://pursae.com"
language: "Go"
languages: ["Go"]
languagePcts: [62]
topics: ["cms", "go", "golang", "wordpress"]
stars: 310
forks: 26
openIssues: 3
closedIssues: 8
watchers: 0
contributors: 7
recentReleases: 10
createdAt: "2026-10-31T19:08:45Z"
lastCommitAt: "2026-12-08T18:02:13Z"
lastReleaseAt: "2026-11-10T06:12:55Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 94
undervaluedScore: 30
maintainers: ["boracomet", "TalhaAksoy", "wafik"]
openGraphImageUrl: "https://opengraph.githubassets.com/d3cf2f6a0a898c589c0468f654928eac3e4f05e88f456d58b6975f64604f8058/pursae/pursae"
---

The admin you already know, on one binary and PostgreSQL, with 18 plugins built in and no PHP anywhere.</p>

## Benchmarks

Same content (1,000 posts, 200 products), Twenty Twenty-Five and the same container limits on both sides (app 2 CPU /
1 GiB, database 1 CPU / 1 GiB): WordPress 7.1.4 on PHP 8.3 with OPcache + JIT against Pursae 0.6.6, 10 concurrent
requests, median of 3 × 20 s runs, Apple M2 Pro under Docker, 2026-12-03.

- **No page cache**: every request renders the page from PostgreSQL / MariaDB.
- **Pursae Cache**: pre-rendered pages, purged automatically on writes (built in, one switch).

Pursae is faster on every page without a cache (search: 98 vs 48 req/s, with a term found in 995 of the 1,000
posts); with Pursae Cache on, cached pages serve 32,000–36,000 req/s.

| | WordPress | Pursae |
|---|---:|---:|
| Single post with the usual plugins (Woo, Yoast, Polylang, ACF, Elementor, CF7 vs built-ins) | 19 req/s | **232 req/s** |
| DB queries, home page with those plugins | 139 | **16** |
| Memory idle, whole stack | 233 MiB | **95 MiB** |

Cached pages tie with WordPress + WP Super Cache + nginx (31,414 vs 34,128 req/s on the home page) and cold start is
the same.
