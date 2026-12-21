---
repo: "raccommode/OpenEasyX"
name: "OpenEasyX"
description: "One private self-hosted suite for discovering, downloading, organizing, and playing media"
readmeQualityOk: true
url: "https://github.com/raccommode/OpenEasyX"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [74, 24]
stars: 49
forks: 9
openIssues: 0
closedIssues: 55
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2026-08-26T15:47:53Z"
lastCommitAt: "2026-12-21T11:01:18Z"
lastReleaseAt: "2026-09-10T06:57:07Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 38
maintainers: ["raccommode", "MajorLOL"]
openGraphImageUrl: "https://opengraph.githubassets.com/1088f3028cadff89fa573061049e123ea83e93e68a16904584f739ee7fd693e6/raccommode/OpenEasyX"
---

# Open EasyX

Open EasyX is one private, self-hosted application for discovering, downloading, organizing, browsing, and playing media: one Node server, one React application, one Docker container, and one media volume.

## What is included

- performer discovery and source association;
- automatic and manual download queues;
- isolated partial downloads in `media/.downloads`, with restart-from-zero recovery;
- an indexed video and photo library with favorites, history, progress, previews, and statistics;
- direct live-cam aggregation and playback from installed source plugins;
- optional automatic subtitle transcription and translation through the plugin store;
- an official, built-in plugin store;
- additional plugin repositories from GitHub, Gitea, Forgejo, GitLab, or any compatible HTTP(S), SSH, or Git remote;
- integrated browser login for plugins that need an authenticated session.

No bridge, iframe, or second application runs behind Open EasyX.

## Screenshots

### One optimized navigation and media library

### Built-in and community plugin stores

## Start with Docker Compose

```bash
mkdir -p data media plugins-external
docker compose up -d
```
