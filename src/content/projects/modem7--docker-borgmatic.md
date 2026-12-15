---
repo: "modem7/docker-borgmatic"
name: "docker-borgmatic"
description: "Container to automate Borgbackups (https://github.com/borgbackup) using Borgmatic (https://github.com/witten/borgmatic)"
readmeQualityOk: true
url: "https://github.com/modem7/docker-borgmatic"
homepage: "https://hub.docker.com/r/modem7/borgmatic-docker"
language: "Shell"
languages: ["Shell"]
languagePcts: [89]
topics: ["apprise", "backup", "borg", "borgbackup", "btrfs", "deduplication", "docker", "healthchecks", "lvm", "mariadb"]
stars: 47
forks: 8
openIssues: 1
closedIssues: 21
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2021-09-10T14:12:33Z"
lastCommitAt: "2026-12-15T09:54:34Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 96
undervaluedScore: 58
maintainers: ["modem7", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/83f3d3ad11cca56861f48b9eaf4913152e6711c61b83e60eca804d0d9c130467/modem7/docker-borgmatic"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/modem7"]
---

# Borgmatic Container

Multiarch fork of [borgmatic-collective/docker-borgmatic](https://github.com/borgmatic-collective/docker-borgmatic) running on [S6 Overlay](https://github.com/just-containers/s6-overlay). Supports `linux/amd64` and `linux/arm64`.

Includes [Borg](https://github.com/borgbackup/borg), [Borgmatic](https://github.com/borgmatic-collective/borgmatic), [Apprise](https://github.com/caronc/apprise), and optional Docker CLI for container stop/start hooks.

---

## How a backup run works

Dashed parts are optional. Step-by-step evidence, the `docker stop` behaviour, secrets and restores are in [docs/](https://github.com/modem7/docker-borgmatic/blob/HEAD/docs/README.md).

---

## Tags

| Tag | Description |
| :---: | --- |
| `latest` | Latest Borgmatic + Borg |
| `2.x.x-1.x.x` | Specific Borgmatic–Borg version pair |

---
