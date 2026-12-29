---
repo: "scrmux/scrmux"
name: "scrmux"
description: "Browser-based remote desktop & cloud gaming/phone hub for humans and AI agents. Supports Android, Sunshine, Linux & RK3588."
readmeQualityOk: true
url: "https://github.com/scrmux/scrmux"
homepage: "https://demo.scrmux.dev"
language: "Go"
languages: ["Go", "JavaScript"]
languagePcts: [43, 35]
topics: ["android", "streaming", "webrtc", "self-hosted", "headless", "super-resolution", "remote-desktop", "mcp", "webcodecs", "sunshine"]
stars: 95
forks: 18
openIssues: 0
closedIssues: 13
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-12-12T08:18:34Z"
lastCommitAt: "2026-12-29T08:05:52Z"
lastReleaseAt: "2026-01-08T02:42:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 50
maintainers: ["huonwe"]
openGraphImageUrl: "https://opengraph.githubassets.com/812234a049cfc1ce9e38980e302d44af8e50e628c8130efd7315f904225b6c4c/scrmux/scrmux"
---

Scrmux

## Scrmux v2.7.0

> **⚠️ Breaking Change (Docker): Default data directory changed from `./data` to `/data`**
> 
> **⚠️ 破坏性变更（Docker）：容器内默认 data 目录由 `./data` 改为 `/data`**
>
> When upgrading your container, make sure to update the container-side mount path in your `docker-compose.yml` from `./data` to `/data` so your existing `config.yml`, `scrmux.db`, and state are preserved:
> 
> 升级 / 重建容器时，请记得将 `docker-compose.yml` 中容器内的挂载路径从 `./data` 改为 `/data`，以免丢失现有 `config.yml` 与 `scrmux.db` 等数据：
>
> Before: 修改前：
> ```yaml
> volumes:
>   - /dev/bus/usb:/dev/bus/usb
>   - ./data:./data
> ```
>
> After: 修改后：
> ```yaml
> volumes:
>   - /dev/bus/usb:/dev/bus/usb
>   - ./data:/data
> ```

> **The unified, zero-client streaming hub for all your screens—built for both humans and AI agents.**
