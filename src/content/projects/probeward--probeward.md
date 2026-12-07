---
repo: "Probeward/probeward"
name: "probeward"
description: "An open-source, agentless-first infrastructure monitoring platform."
readmeQualityOk: true
url: "https://github.com/Probeward/probeward"
language: "Rust"
languages: ["Rust"]
languagePcts: [83]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 0
recentReleases: 1
createdAt: "2026-11-28T16:40:12Z"
lastCommitAt: "2026-12-07T10:24:40Z"
lastReleaseAt: "2026-12-03T16:47:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 51
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/a22905621dd64169f2b997afe6a96db85ad6087e90edaad7e0066277971da250/Probeward/probeward"
---

# Probeward - agentless monitoring tool

Probeward is an open-source **agentless** network and infrastructure monitoring tool. It keeps a
tree of probes, groups, devices and sensors whose settings inherit downwards, finds devices on a subnet
and proposes sensors for them, and notifies you when a sensor fails and again when it recovers. It is one
binary plus PostgreSQL 18, with its own web interface and REST API, under the AGPL, with no sensor limits
and no paid edition.

## What it monitors

Nothing is installed on the monitored machines. Probeward reads them over the protocols they already speak.
