---
repo: "solidping/solidping"
name: "solidping"
description: "The next step after Uptime Kuma: a REST API, checks from several locations, PostgreSQL, SSO, and an importer that brings your monitors over in one command. Self-hostable, 47 check types, in a single Go binary."
readmeQualityOk: true
url: "https://github.com/solidping/solidping"
homepage: "https://docs.solidping.io/"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [75, 24]
topics: ["alerting", "devops", "distributed-systems", "golang", "health-check", "incident-management", "monitoring", "observability", "on-call", "postgresql"]
stars: 96
forks: 7
openIssues: 6
closedIssues: 178
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2026-03-22T22:29:37Z"
lastCommitAt: "2026-12-22T10:42:05Z"
lastReleaseAt: "2026-07-19T19:51:42Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 41
maintainers: ["fclairamb", "matheusfenolio", "renovate[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1189028253/b27fb24f-1fbe-49bd-8f73-2f3f5b3aa6f6"
discussionCount: 15
---

# SolidPing

**Distributed, self-hostable uptime monitoring.**
49 check types, multi-region workers, private agents, status pages,
incidents and on-call escalation, in a single Go binary.

## 🚀 Quick start

One command, one open port, and you are monitoring:

```bash
docker run --pull always -p 4000:4000 --name solidping --hostname solidping -v solidping-data:/data \
  -e SP_ADMIN_PASSWORD='solidpass' ghcr.io/fclairamb/solidping
```

> **Important**
>
> - Open **http://localhost:4000** in your browser
> - Initial email: `admin@solidping.io`
> - Password: `solidpass` — or what you set on `SP_ADMIN_PASSWORD`
> - You will be asked to pick a new password on first login

- `--pull always` fetches the latest release: without it, Docker reuses any `latest` image already on the machine, however old.
- `--hostname` is required: the worker name comes from it and must match `^[a-z][a-z0-9-]{2,20}$` (or set `SP_NODE_NAME`).
- Data (SQLite database and uploads) lives in `/data`, so keep the volume.
- For production, use PostgreSQL: add `-e SP_DB_TYPE=postgres -e SP_DB_URL='postgresql://user:pass@host:5432/solidping'`. Migrations run on first boot.
