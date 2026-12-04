---
repo: "Gill-Bates/unifi-os-server"
name: "unifi-os-server"
description: "Run UniFi OS Server in a Docker container with persistent storage, systemd support, and multi-architecture images."
readmeQualityOk: true
url: "https://github.com/Gill-Bates/unifi-os-server"
language: "Shell"
languages: ["Shell"]
languagePcts: [81]
topics: ["networking", "ubiquiti", "unifi"]
stars: 24
forks: 1
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-05-12T06:12:23Z"
lastCommitAt: "2026-12-04T19:58:02Z"
lastReleaseAt: "2026-12-04T15:38:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 38
maintainers: ["Gill-Bates"]
openGraphImageUrl: "https://opengraph.githubassets.com/9c4ba3c4102819c52abba31444aed45defa07723f043f2fcd29e72197efaa907/Gill-Bates/unifi-os-server"
---

---

## ✨ Features

| Category | Highlights |
|---|---|
| **Official software** | The internal `uosserver` image is extracted from the official Ubiquiti installer and wrapped in a systemd runtime image |
| **Multi-architecture** | `amd64` and `arm64` under one manifest, tagged `latest` and `<version>` |
| **Persistent data** | All UniFi state lives in bind mounts under `./data` and survives container recreation |
| **Automatic builds** | A daily workflow checks for new UniFi OS Server releases and builds the matching image |
| **Diagnostics** | Built-in `diagnostics` command checks services, databases, ports, disk space, mounts, and journal errors |
| **Security scanning** | Every release lists the Trivy CRITICAL and HIGH counts per architecture |
| **Synology** | Optional runtime patches with `HARDWARE_PLATFORM=synology` |

---
