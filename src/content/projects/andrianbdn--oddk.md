---
repo: "AndrianBdn/oddk"
name: "oddk"
description: "Opinionated Database Deployment Kit — locally running RDS for PostgreSQL"
readmeQualityOk: true
url: "https://github.com/AndrianBdn/oddk"
homepage: "https://oddk.dev"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["backup", "devops", "docker", "postgres", "postgresql", "postgresql-database", "cli", "database-management", "golang", "rds"]
stars: 130
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-13T14:37:38Z"
lastCommitAt: "2026-12-16T16:20:37Z"
lastReleaseAt: "2026-07-22T08:34:08Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 85
undervaluedScore: 12
maintainers: ["AndrianBdn", "satvik007"]
openGraphImageUrl: "https://opengraph.githubassets.com/b51ba5255fb9b657c37bca263b3ea2e905893e2967dd1b98e1715719853f8217/AndrianBdn/oddk"
---

# ODDK — Opinionated Database Deployment Kit

**Run PostgreSQL on your own Linux box with the ergonomics of a managed service.**

ODDK is a single Go binary that manages PostgreSQL the way a cloud provider's
managed database does — create an instance, get a connection string, take
scheduled snapshots, ship them offsite to S3, watch health, restore on demand,
upgrade major versions — except it all runs locally against Docker, on hardware
you control. Think "a small, self-hosted RDS for Postgres."

```bash
oddk create --name app --version 18 --port 5432 --cpu 4 --ram 8   # pulls the image if needed
oddk instance get-postgres-password app --conn
# postgresql://postgres:••••••••@10.88.0.1:5432/postgres
```

---
