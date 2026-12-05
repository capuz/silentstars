---
repo: "egeominotti/bunqueue-dashboard"
name: "bunqueue-dashboard"
description: "Web dashboard that fully drives a bunqueue server. queues, jobs, DLQ, cron, webhooks, workers"
readmeQualityOk: true
url: "https://github.com/egeominotti/bunqueue-dashboard"
homepage: "https://egeominotti.github.io/bunqueue-dashboard/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["bun", "dashboard", "job-queues", "bunqueue", "background-jobs", "bullmq-alternative", "task-queue-typescript", "dashboard-queue", "deno", "nodejs"]
stars: 19
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-01T20:20:38Z"
lastCommitAt: "2026-12-05T19:37:18Z"
lastReleaseAt: "2026-07-03T00:41:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 44
maintainers: ["egeominotti"]
openGraphImageUrl: "https://opengraph.githubassets.com/e08df6ffa64fd8e16f0408ebf6448e5f3fdecd6627cb889acc813f499813f75d/egeominotti/bunqueue-dashboard"
discussionCount: 1
---

# bunqueue dashboard

**Cyber TUI web dashboard and local control plane for [Bunqueue](https://github.com/egeominotti/bunqueue). Manage queues, jobs, Kubernetes Active-Active HA clusters, flows, workflows, metrics, SQLite, S3 backups, and local brokers from your browser.**

  &nbsp;·&nbsp;
  &nbsp;·&nbsp;
  &nbsp;·&nbsp;
  &nbsp;·&nbsp;

---

## Install in 10 seconds

Pick one command below. Every standalone option bundles the UI, the `/api/*` proxy, and the local control agent in a single process.

### macOS / Linux (single binary, no dependencies)

```bash
curl -fsSL https://egeominotti.github.io/bunqueue-dashboard/install.sh | sh && bunqueue-dashboard --open
```

### Windows PowerShell (single binary)

```powershell
irm https://egeominotti.github.io/bunqueue-dashboard/install.ps1 | iex; bunqueue-dashboard --open
```

### Zero-install with Bun (`bunx`)

```bash
bunx bunqueue-dashboard --open
```

### Docker / Docker Compose

```bash
docker run --rm -p 127.0.0.1:8080:80 \
  -e BUNQUEUE_URL=http://host.docker.internal:6790 \
  ghcr.io/egeominotti/bunqueue-dashboard:latest
```
