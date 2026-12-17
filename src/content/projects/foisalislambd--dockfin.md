---
repo: "foisalislambd/dockfin"
name: "dockfin"
description: "An open-source, self-hostable PaaS alternative to Vercel, Heroku, Netlify and coolify deploy static sites, databases, full-stack applications, and 400+ one-click apps and services on your own servers with ease."
readmeQualityOk: true
url: "https://github.com/foisalislambd/dockfin"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [67, 30]
topics: ["application-hosting", "cloud-platform", "coolify-alternative", "deployment", "devops", "docker", "golang", "one-click-deploy", "open-source", "paas"]
stars: 11
forks: 8
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-07-30T07:53:03Z"
lastCommitAt: "2026-12-17T05:31:02Z"
lastReleaseAt: "2026-08-07T08:11:19Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 96
undervaluedScore: 60
maintainers: ["foisalislambd", "cursoragent", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/18f82c8496fa5f23694dd555979ad50dd5bc2a16c8bb5c03a6f44f5c5067841f/foisalislambd/dockfin"
discussionCount: 1
---

A self-hosted control plane for Docker over SSH — dashboard, API, and CLI in one place.

  Website: <a href="https://dockfin.foisal.org">dockfin.foisal.org</a>
  ·
  Images: <code>ghcr.io/foisalislambd/dockfin</code>
  ·

---

Dockfin is a central control plane. The browser talks to a Go API; the API keeps desired state in PostgreSQL and runs builds and lifecycle actions on your servers over SSH. There is no long-lived deploy agent on the target machine. One production image serves both the API and the dashboard.

The clip is a local dashboard: sign in, the fleet pulse, a project with an application, database, and service, a server, and the one-click catalog filtered to Grafana. The host in that session was registered but not reachable, so resources stay in the default `exited` state until a deploy can reach Docker.
