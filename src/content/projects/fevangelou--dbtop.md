---
repo: "fevangelou/dbtop"
name: "dbtop"
description: "A modern take on database monitoring, in an htop/btop-like terminal UI (TUI), supporting MySQL/MariaDB/Percona, Postgres, SQLite & Redis/Valkey"
readmeQualityOk: true
url: "https://github.com/fevangelou/dbtop"
homepage: "https://dbtop.nuevvo.com/"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["database-monitoring", "db-monitoring", "htop-for-databases", "mariadb-monitor", "mobile-friendly", "mysql-monitoring", "percona-monitoring", "postgres-monitoring", "redis-monitoring", "tablet-friendly"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-12-10T12:49:46Z"
lastCommitAt: "2026-12-13T19:10:25Z"
lastReleaseAt: "2026-12-11T12:47:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 60
maintainers: ["fevangelou", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/bbf3bdfdf2398bbb8cbb49b13e9a6cf528105a69301c7b7c473f3ed198e936a7/fevangelou/dbtop"
---

# dbtop

**Latest Version:** **v3.0** — released on December 13, 2026 ([CHANGELOG](https://github.com/fevangelou/dbtop/blob/HEAD/CHANGELOG.md))

A modern take on database monitoring, in a responsive `htop`/`btop`-like terminal UI (TUI) for **Linux & BSD**—inspired by [mytop](https://github.com/fevangelou/mytop) and [btop/bpytop](https://github.com/aristocratos/bpytop).

**dbtop** ships as a single static binary with native pure-Go drivers for **MySQL**, **MariaDB**, **Percona**, **PostgreSQL**, **Redis / Valkey**, **SQLite**, **SQL Server**, **Oracle DB**, and **ClickHouse**.

---

## Quick Install (Linux & BSD)

Download the prebuilt static binary for your OS and architecture directly into `/usr/local/bin/dbtop`:

### Linux — Intel / AMD (`x86_64`)
```bash
curl -fsSL -o /usr/local/bin/dbtop https://github.com/fevangelou/dbtop/releases/latest/download/dbtop-linux-amd64 && chmod +x /usr/local/bin/dbtop
```

### Linux — ARM (`aarch64` / `arm64`)
```bash
curl -fsSL -o /usr/local/bin/dbtop https://github.com/fevangelou/dbtop/releases/latest/download/dbtop-linux-arm64 && chmod +x /usr/local/bin/dbtop
```
