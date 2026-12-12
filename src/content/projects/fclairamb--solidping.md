---
repo: "fclairamb/solidping"
name: "solidping"
description: "The next step after Uptime Kuma: a REST API, checks from several locations, PostgreSQL, SSO, and an importer that brings your monitors over in one command. Self-hostable, 47 check types, in a single Go binary."
readmeQualityOk: true
url: "https://github.com/fclairamb/solidping"
homepage: "https://www.solidping.io"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [76, 23]
topics: ["alerting", "devops", "distributed-systems", "golang", "health-check", "incident-management", "monitoring", "observability", "on-call", "postgresql"]
stars: 85
forks: 7
openIssues: 7
closedIssues: 115
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2026-03-22T22:29:37Z"
lastCommitAt: "2026-12-12T21:31:29Z"
lastReleaseAt: "2026-07-19T19:51:42Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 42
maintainers: ["fclairamb", "renovate[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1189028253/b27fb24f-1fbe-49bd-8f73-2f3f5b3aa6f6"
discussionCount: 11
---

# SolidPing

**Distributed, self-hostable uptime monitoring.**
47 check types, multi-region workers, private agents, status pages,
incidents and on-call escalation, in a single Go binary.

https://github.com/user-attachments/assets/fe207622-7957-4e85-8a3c-d33281799f4b

## Run it

```bash
docker run --pull always -p 4000:4000 --name solidping --hostname solidping -v solidping-data:/data \
  -e SP_ADMIN_PASSWORD='solidpass' ghcr.io/fclairamb/solidping
```

Open http://localhost:4000 and sign in as `admin@solidping.io` with the password you set in `SP_ADMIN_PASSWORD`. You must pick a new one on first login: the account can do nothing else until then.

Without `SP_ADMIN_PASSWORD`, the server generates a password and prints it once at the first start (`docker logs solidping 2>&1 | grep "First login"`). Lost it? Restart with `SP_ADMIN_PASSWORD` set: it replaces the password as long as it has not been changed yet.
