---
repo: "grelinfo/grelmicro"
name: "grelmicro"
description: "Keep your async Python service correct on more than one replica: scheduled jobs, locks, rate limits and circuit breakers on Redis, PostgreSQL or SQLite. FastAPI, Litestar, FastStream."
readmeQualityOk: true
url: "https://github.com/grelinfo/grelmicro"
homepage: "https://grelmicro.grel.info"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["fastapi", "faststream", "leader-election", "python", "asyncio", "circuit-breaker", "resilience", "cache", "cron", "distributed-lock"]
stars: 5
forks: 4
openIssues: 77
closedIssues: 453
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2024-10-21T04:31:31Z"
lastCommitAt: "2026-12-30T20:35:27Z"
lastReleaseAt: "2026-12-30T19:58:49Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 100
maintainers: ["grelinfo", "dependabot[bot]", "pre-commit-ci[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/875906397/87797c57-2642-4e72-ac92-9d749dcf3d01"
discussionCount: 0
postedAt: "2026-10-23T08:52:59.686Z"
---

Run a second copy of your app and things break quietly. The cron job runs twice. The rate limit lets through twice the traffic. One replica keeps calling a dead service the other already gave up on.

grelmicro fixes that with one line that says where shared state lives: Redis, Valkey, PostgreSQL or SQLite. Works with FastAPI, Starlette, Litestar and FastStream. Python 3.14+.

```bash
pip install "grelmicro[fastapi,redis]"
```

______________________________________________________________________

**Documentation**: [https://grelmicro.grel.info/](https://grelmicro.grel.info)

**Source Code**: [https://github.com/grelinfo/grelmicro](https://github.com/grelinfo/grelmicro)

______________________________________________________________________

## Start with one pattern

Run a task once a minute across all your replicas, not once per replica. Create a file `main.py` with:
