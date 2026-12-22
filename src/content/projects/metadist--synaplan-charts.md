---
repo: "metadist/synaplan-charts"
name: "synaplan-charts"
description: "Helm charts to deploy Synaplan on Kubernetes with MariaDB Galera Clusters and various Inference servers"
readmeQualityOk: true
url: "https://github.com/metadist/synaplan-charts"
language: "Go Template"
languages: ["Go Template"]
languagePcts: [60]
stars: 231
forks: 24
openIssues: 1
closedIssues: 6
watchers: 12
contributors: 4
recentReleases: 2
createdAt: "2025-11-06T13:19:31Z"
lastCommitAt: "2026-12-22T20:15:23Z"
lastReleaseAt: "2026-11-16T20:06:31Z"
status: "thriving"
tags: []
healthScore: 96
undervaluedScore: 42
maintainers: ["orgaralf", "renovate[bot]", "dschmidt"]
openGraphImageUrl: "https://opengraph.githubassets.com/382580e75d6c00ce9a5770ff0311b7fde31651067a47e4ec76ae049370f70564/metadist/synaplan-charts"
---

# Synaplan Charts

Official Helm charts for deploying Synaplan on Kubernetes. Neighbours, feature
pins, identity, the model catalog, and admin settings are Helm values. A pinned
value is locked in the admin UI.

The value reference for the application chart is
[charts/synaplan/README.md](https://github.com/metadist/synaplan-charts/blob/HEAD/charts/synaplan/README.md).

## Charts

| Chart | Version in this repo | What it runs |
| ----- | -------------------- | ------------ |
| [synaplan](https://github.com/metadist/synaplan-charts/blob/HEAD/charts/synaplan/) | 0.13.0 | Synaplan 5.10.2 (whisper.cpp transcription in the image), plus bundled Redis, a Messenger worker, a scheduler, optional Piper text-to-speech (image 2.1.1) and optional meeting notes for Jitsi |
| [synaplan-nextcloud](https://github.com/metadist/synaplan-charts/blob/HEAD/charts/synaplan-nextcloud/) | 0.2.0 | Nextcloud app 2.0.0, installed into a Nextcloud in the same namespace ([app](https://github.com/metadist/synaplan-nextcloud)) |
| [synaplan-opendesk](https://github.com/metadist/synaplan-charts/blob/HEAD/charts/synaplan-opendesk/) | 0.3.0 | Portal tile for Synaplan on openDesk |
