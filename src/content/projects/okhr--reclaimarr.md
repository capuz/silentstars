---
repo: "Okhr/reclaimarr"
name: "reclaimarr"
description: "A tool to automatically reclaim disk space on your media server by intelligently deleting content from Jellyfin, Sonarr, and Radarr based on watch history and age."
readmeQualityOk: true
url: "https://github.com/Okhr/reclaimarr"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 47
forks: 6
openIssues: 4
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-11-18T10:06:46Z"
lastCommitAt: "2026-12-28T13:54:00Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 51
undervaluedScore: 22
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/2c87cf98fcb8b7b770dc9dd5f79d0b75d9c3d96fb3f894a44834e5cc464e97bf/Okhr/reclaimarr"
---

# Reclaimarr

A Python CLI tool to automatically manage disk space by intelligently deleting media from a Jellyfin media stack based on watch history, age, and usage patterns.

## Features

- **Intelligent Deletion:** Prioritizes media for deletion based on watch history (never watched, last watched date).
- **Multi-API Integration:** Fetches data from Jellyfin, Jellystat, Jellyseerr, Radarr, and Sonarr for a holistic view of your media.
- **Disk Space Management:** Automatically deletes media to keep disk usage below a target percentage, or free space above a target in GB.
- **Safety First:** Includes a `DRY_RUN` mode to preview deletions without affecting your files.
- **Configurable:** Easily configure API endpoints, keys, and deletion thresholds via a `.env` file.
- **Dockerized:** Comes with a `Dockerfile` and `docker-compose.yml` for easy, containerized deployment.

## Prerequisites

- Python 3.12+
- Docker (for containerized deployment)
- Access to a Jellyfin media stack with the following services:
  - Jellyfin
  - Jellystat
  - Jellyseerr
  - Radarr
  - Sonarr
