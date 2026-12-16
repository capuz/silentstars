---
repo: "MaximeCaty/AL-Company-Data-Import-Export"
name: "AL-Company-Data-Import-Export"
description: "Offer AL replacement for NAV legacy \"Import/Export Data File\" — fast, schema-aware, and binary-compressed for Business Central."
readmeQualityOk: true
url: "https://github.com/MaximeCaty/AL-Company-Data-Import-Export"
language: "AL"
languages: ["AL"]
languagePcts: [94]
stars: 19
forks: 5
openIssues: 2
closedIssues: 0
watchers: 3
contributors: 1
recentReleases: 1
createdAt: "2026-02-27T18:15:20Z"
lastCommitAt: "2026-12-16T16:45:23Z"
lastReleaseAt: "2026-12-16T16:47:04Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 54
undervaluedScore: 23
maintainers: ["MaximeCaty"]
openGraphImageUrl: "https://opengraph.githubassets.com/f0a490de06ba1b5412a9cca9734ac4ec8d8be217bfa5015cfb9c029a60979085/MaximeCaty/AL-Company-Data-Import-Export"
discussionCount: 1
---

# AL Company Data Import / Export

**Copy companies between Business Central environments — any version, any schema.**
Export a company to a compressed archive, import it into another instance: different BC version, different extensions, different tenant. Compatible On-premise or SaaS.

The modern replacement for NAV's *"Import / Export Data File"* — without the frozen client, the all-or-nothing rollback, or the failure on the first schema difference.

**8.6 million records · 45 GB mdf database → 166 MB archive → imported in 5 minutes.** *(on-premise, 4 threads — full numbers in [Performance](#4-performance))*

- **Pick what you copy** — per-table selection, with or without logs, archives, global data, system fields.
- **Schema mismatch is handled** — tables and fields are auto-matched across versions; you review and override the mapping before import.
- **Nothing freezes** — multithreaded, progress per thread, errors logged and skipped instead of rolling back everything.
- **Small archives** — highly efficient data codec and compression, make archive tiny and fast to process - see archive format : [CARC file format](https://github.com/MaximeCaty/CARC-File-Format)
