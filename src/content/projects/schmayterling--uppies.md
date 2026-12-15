---
repo: "schmayterling/uppies"
name: "uppies"
description: "the cute and fast uptime monitor"
readmeQualityOk: true
url: "https://github.com/schmayterling/uppies"
homepage: "https://uppies.ryana.dev"
language: "Go"
languages: ["Go"]
languagePcts: [76]
stars: 204
forks: 7
openIssues: 11
closedIssues: 14
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-22T03:51:26Z"
lastCommitAt: "2026-12-15T10:07:15Z"
status: "newborn"
tags: ["solo_builder", "funded", "under_pressure"]
healthScore: 88
undervaluedScore: 27
maintainers: ["schmayterling"]
openGraphImageUrl: "https://opengraph.githubassets.com/2e958c6ed0be2d62cb6481c1413734662b427ffd215966734c7f84162b57288e/schmayterling/uppies"
fundingLinks: ["GITHUB:https://github.com/schmayterling"]
---

# uppies

uppies is a self-hosted uptime monitor with **a public status page for each project**. the same monitor can appear on several pages, and the homepage shows uptime and recent incidents across them.

[see it live](https://status.ryana.dev/) • [try the demo](https://tryuppies.ryana.dev/) • [user guide](https://uppies.ryana.dev/docs/) • [api reference](https://uppies.ryana.dev/api/)

## features
- monitor websites, dns, mail servers, databases and [docker or podman containers](#container-monitors)
- catch missed jobs and certificates about to expire
- send alerts to discord, slack, email* (requires setup) or a webhook
- send a heartbeat to another monitor to check on uppies itself
- give each project its own domain and branding
- 88x31 badges for your monitors/status pages
- very customizable!!
- granular as much as you want it to be
- clean ui (i am still working on it)
- fast
- uppies

## run it!

```sh
git clone https://github.com/schmayterling/uppies.git
cd uppies
docker compose -f compose.sqlite.yaml up -d
```

to build from source, use go 1.27.4 or newer.

```sh
go build -o uppies ./cmd/uppies
./uppies -addr 127.0.0.1:8080 -db uppies.db
```
