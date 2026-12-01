---
repo: "nklmilojevic/home"
name: "home"
description: "My home setup with all things needed for managing media, home automation and more."
readmeQualityOk: true
url: "https://github.com/nklmilojevic/home"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [53, 38]
topics: ["gitops", "k8s-at-home", "kubernetes", "renovate"]
stars: 17
forks: 1
openIssues: 1
closedIssues: 4
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2023-01-21T19:58:03Z"
lastCommitAt: "2026-12-01T09:02:59Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 64
maintainers: ["homelab-crafter[bot]", "nklmilojevic"]
openGraphImageUrl: "https://opengraph.githubassets.com/b956d3ea4136487e4d57a0c920671a7a6ecb297f0a2213a1eba8c1a9358dabb2/nklmilojevic/home"
---

# home

My homelab, as code. Everything I need to run media, home automation, storage and a pile of self-hosted apps - set up so I can rebuild the whole thing from a git clone and a few `just` recipes.

It's a [Talos Linux](https://www.talos.dev/) Kubernetes cluster driven by [Flux](https://fluxcd.io/). I push to `main`, Flux applies it. That's the whole workflow.

## What's running

Around 40 apps across ~15 namespaces. The parts I actually care about:

- **home** - Home Assistant, Zigbee2MQTT, ESPHome, go2rtc, mosquitto - the whole home automation side
- **media** - Plex, Sonarr, Radarr, SABnzbd, qBittorrent, the usual suspects
- **o11y** - VictoriaMetrics, VictoriaLogs, Vector, Grafana, gatus
- **misc** - Paperless, Forgejo, n8n, Stirling-PDF and a few others

Networking, storage, secrets and backups all run in-cluster too - see below.
