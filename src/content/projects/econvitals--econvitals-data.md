---
repo: "econvitals/econvitals-data"
name: "econvitals-data"
description: "Data plane for econvitals.org — chart data + images served via raw URLs (chartbook REBUILD.md Stage B)"
readmeQualityOk: true
url: "https://github.com/econvitals/econvitals-data"
language: "HTML"
languages: ["HTML", "Python"]
languagePcts: [76, 24]
stars: 5
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-10T17:46:34Z"
lastCommitAt: "2026-12-15T17:00:06Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 45
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/be1b7d47b36e5c7ddbda500736deeb83fe2baec9c3b02a21ef80cadbf7ec26f0/econvitals/econvitals-data"
---

# econvitals-data

The data plane for econvitals.org: chart data (JSON) and chart images (PNG), read by the site's
pages directly over raw.githubusercontent.com URLs (commit-pinned where freshness matters).
Everything here is already publicly served on econvitals.org; nothing sensitive belongs in this
repo — briefings PDFs, maclow research summaries, and all page code live in the (private)
econvitals/site repo.

Layout mirrors the site's paths one-to-one: `data/`, `img/`, `lab/<slug>/`, `tools/<slug>/`.

Writers: the chartbook release desk and slow lane on the fleet host, plus the relocated
lab/tools refresh workflows. Every writer must push with the fetch + merge --ff-only retry
pattern. History is NOT compacted: a monthly compaction was planned and never built (no job, script or Action exists; checked 2026-11-24), so every past version of every file stays publicly retrievable, including through forks and CDNs. Never commit anything here that could not stay public forever.
