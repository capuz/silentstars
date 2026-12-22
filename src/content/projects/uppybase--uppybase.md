---
repo: "uppybase/uppybase"
name: "uppybase"
description: "Open-source uptime monitoring that runs on your own server: checks, alerts and public status pages. In beta."
readmeQualityOk: true
url: "https://github.com/uppybase/uppybase"
homepage: "https://uppybase.com"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [59, 39]
topics: ["alerting", "docker", "heartbeat-monitoring", "monitoring", "open-source", "react", "rust", "self-hosted", "status-page", "uptime"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-02T13:31:41Z"
lastCommitAt: "2026-12-22T12:55:58Z"
lastReleaseAt: "2026-12-19T11:05:24Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 88
undervaluedScore: 58
maintainers: ["NLDylan", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1480777584/825044fb-a156-4ec1-979c-22143c670b8d"
---

# uppybase

Open-source uptime monitoring that runs on your own server. uppybase checks your websites, servers and scheduled jobs, tells you when one of them stops working, and shows the people who depend on them how things stand.

Your monitors, results and credentials stay in your own database. There is no hosted version and no telemetry.

> **Warning**
>
> **uppybase is in beta.** So is Laravel for Rust, the framework it is built on. Expect bugs and changes between versions that need a manual step, and keep a [backup](#backups) before you upgrade. Don't make it the only thing watching a service you can't afford to miss. Please report what breaks in the [issues](https://github.com/uppybase/uppybase/issues).

[Install](#install) · [What you get](#what-you-get) · [Self-hosting](#self-hosting) · [REST API](#rest-api) · [Releases](https://github.com/uppybase/uppybase/releases)

## Install

On a server with Docker and Compose v2:

```shell
curl -fsSL https://raw.githubusercontent.com/uppybase/uppybase/main/install.sh | sh
```
