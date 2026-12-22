---
repo: "nextage-soft/dockz"
name: "dockz"
description: "Docker & Linux VMs on Apple Silicon — free, open-source Docker Desktop alternative. ~8 MB native app, real dockerd, k3s/k8s machines, no Homebrew."
readmeQualityOk: true
url: "https://github.com/nextage-soft/dockz"
homepage: "https://dockz.nextagesoft.com"
language: "Swift"
languages: ["Swift"]
languagePcts: [89]
topics: ["apple-silicon", "arm64", "colima", "containers", "devops", "docker", "docker-desktop-alternative", "k3s", "kubernetes", "macos"]
stars: 15
forks: 5
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 7
createdAt: "2026-07-16T05:56:47Z"
lastCommitAt: "2026-12-22T10:40:02Z"
lastReleaseAt: "2026-12-22T09:42:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 41
maintainers: ["tieuanhquoc", "cloudflare-workers-and-pages[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1302378085/bf220fdc-bed3-41ee-a1a4-39d80848bcb3"
---

plus a Docker Desktop–style dashboard and Multipass-style Linux machines.</p>

  &nbsp;·&nbsp; <a href="https://dockz.nextagesoft.com">Website</a>
  &nbsp;·&nbsp; <a href="CHANGELOG.md">Changelog</a>
  &nbsp;·&nbsp; <a href="docs/deployment-guide.md">Signing guide</a>

Built entirely on Apple's **Virtualization.framework** — no external runtimes,
one Swift dependency (Apple's own swift-nio-ssl, pinned exactly). The engine is exposed to the host
as a normal Docker context: `docker`, `docker compose`, and buildx just work.

---

## Screenshots

|                       Containers                       |                     Monitor                     |
| :---------------------------------------------------: | :---------------------------------------------: |
|         |         |
|        **Remote engine over TLS (Secure Enclave key)**  |                  **Machines**                   |
|  |       |
|                       **Images**                       |               **Settings / About**              |
|                 |       |

---
