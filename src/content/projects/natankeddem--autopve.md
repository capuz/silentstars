---
repo: "natankeddem/autopve"
name: "autopve"
description: "Containerized GUI application which hosts answers for Proxmox automated installation."
readmeQualityOk: true
url: "https://github.com/natankeddem/autopve"
language: "Python"
languages: ["Python"]
languagePcts: [90]
topics: ["docker-container", "lxc-container", "proxmox"]
stars: 125
forks: 12
openIssues: 1
closedIssues: 19
watchers: 5
contributors: 5
recentReleases: 0
createdAt: "2024-04-30T23:45:28Z"
lastCommitAt: "2026-12-15T19:05:20Z"
lastReleaseAt: "2024-10-02T16:24:26Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 99
undervaluedScore: 45
maintainers: ["natankeddem", "leeramsay"]
openGraphImageUrl: "https://opengraph.githubassets.com/b6d30d97b1f1f6b0a5a7ec6ab03ace4960bcbd013e13b57fb94cd28c5eb7262e/natankeddem/autopve"
---

# autopve

## Demo

https://github.com/natankeddem/autopve/assets/44515217/9439e2e2-a7bf-4677-aea8-0684318bea6c

## Information

GUI configurable web server for Proxmox automated installation. More information about the automated installation feature built into the Proxmox installation media can be found [here](https://pve.proxmox.com/wiki/Automated_Installation).

## Features

- **Dynamic Answers**: Allows multiple answers to be accessable at the same address by responding only to matching system information.
- **Answer Inheritance**: Allows defining common configurations in the "Default" answer and then only needing to specify alterations in other answers.
- **History**: All answer requests are logged and all system and response information is displayed.
- **Live Notifications**: Request activity displayed in realtime.

### Using Docker

1. Download `docker-compose.yml`.

2. Customize the `docker-compose.yml` file to suit your requirements.

3. Run the application using Docker Compose:

   ```bash
   docker-compose up -d
   ```

### Using Proxmox LXC Container

1. Download `pve-install.yml` and `inv.yml`.
