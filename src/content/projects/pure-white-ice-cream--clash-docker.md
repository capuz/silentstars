---
repo: "pure-white-ice-cream/clash-docker"
name: "clash-docker"
description: "Deploy a proxy service with Docker, with a built-in web dashboard, supporting subscription conversion and scheduled updates."
originalDescription: "用 Docker 部署代理服务，内置 Web 面板，支持订阅转换和定时更新。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/pure-white-ice-cream/clash-docker"
language: "Shell"
languages: ["Shell"]
languagePcts: [81]
stars: 41
forks: 6
openIssues: 1
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2025-11-05T08:22:54Z"
lastCommitAt: "2026-12-29T14:35:27Z"
lastReleaseAt: "2026-12-29T14:39:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 37
maintainers: ["pure-white-ice-cream"]
openGraphImageUrl: "https://opengraph.githubassets.com/a0e3008354ad1e861b81339419d517d4639b6a422f6f800a0a8d577d2df0331d/pure-white-ice-cream/clash-docker"
---

Manage proxies through a web dashboard, update subscriptions on a schedule, and share the converted subscriptions with other devices on your local network.

This project is maintained independently and uses [Mihomo](https://github.com/MetaCubeX/mihomo) **v1.19.36**, Zashboard **v3.30.0** (system font package), and Subconverter **v0.9.2**. Images support `linux/amd64`, `linux/arm64`, `linux/arm/v7`, and `linux/386`.

## Quick Start

### Docker Compose

1. Download [docker-compose.yml](https://github.com/pure-white-ice-cream/clash-docker/blob/HEAD/docker-compose.yml) and [.env.example](https://github.com/pure-white-ice-cream/clash-docker/blob/HEAD/.env.example) from the repository and place them in the same directory.
2. Copy `.env.example` to `.env`, and change `sub_url` to your subscription URL. Separate multiple subscriptions with `|`.
3. Run `docker compose up -d` in that directory.
4. Open `http://<host IP>:9090/ui/` in a browser. On first visit, enter `SECRET`. If it isn't set, the container generates a key, which you can view with `docker compose logs clash-docker`.
