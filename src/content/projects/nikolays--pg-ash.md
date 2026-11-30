---
repo: "NikolayS/pg_ash"
name: "pg_ash"
description: "Active Session History for PostgreSQL — wait event sampling with zero bloat (pg_cron + PGQ-style partition rotation)"
readmeQualityOk: true
url: "https://github.com/NikolayS/pg_ash"
language: "PLpgSQL"
languages: ["PLpgSQL"]
languagePcts: [85]
stars: 258
forks: 17
openIssues: 14
closedIssues: 115
watchers: 5
contributors: 3
recentReleases: 0
createdAt: "2026-02-12T03:42:56Z"
lastCommitAt: "2026-11-30T12:37:01Z"
lastReleaseAt: "2026-07-07T13:36:07Z"
status: "thriving"
tags: []
healthScore: 96
undervaluedScore: 33
maintainers: ["samo-agent", "NikolayS"]
openGraphImageUrl: "https://opengraph.githubassets.com/76dffd87d4bee6e8e362c2394eb6d62238514f69bb732a1f32b13a4f57d45954/NikolayS/pg_ash"
---

# pg_ash: Active Session History for Postgres

**The spike is gone. Find what Postgres was waiting for.**

pg_ash keeps sampled activity history inside Postgres.
Give an agent SQL access to investigate when load rose, which waits dominated,
and which statements experienced them.
It is plain SQL and PL/pgSQL, not a C extension.
pg_ash itself needs no `shared_preload_libraries` entry or restart.
Installation permissions and statistics visibility still apply.

*Illustrative incident — real sampled backends, compressed/restamped timeline;
not measured wall-clock workload performance. The [lock lab](https://github.com/NikolayS/pg_ash/blob/HEAD/examples/README.md#beforeafter-lock-lab)
uses real elapsed time.*

The chart shows average active sessions (AAS), grouped by wait event.
Three sessions waiting throughout ten seconds contribute 30 backend-seconds.
Across a 60-second window, that is 0.5 AAS.
AAS measures sampled activity, not CPU utilization or query latency.
