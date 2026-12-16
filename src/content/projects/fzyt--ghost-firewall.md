---
repo: "fzyt/ghost-firewall"
name: "ghost-firewall"
description: "A web-based management panel for nftables firewalls on OpenWrt: rule management / port knocking / port forwarding / DDNS / authenticated reverse proxy gateway"
originalDescription: "基于 OpenWrt 的 nftables 防火墙 Web 管理面板：规则管理 / 端口敲门 / 端口转发 / DDNS / 带认证的反向代理网关"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/fzyt/ghost-firewall"
language: "Python"
languages: ["Python"]
languagePcts: [73]
topics: ["ddns", "firewall", "home-network", "luci", "nftables", "nginx", "openwrt", "port-knocking", "reverse-proxy", "self-hosted"]
stars: 6
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-03-19T07:01:39Z"
lastCommitAt: "2026-12-16T09:06:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 54
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/c0de0e975a7c75fe733e5b767cefbee22cf71b198a26caa6f03db0a177a2eb85/fzyt/ghost-firewall"
discussionCount: 0
---

# Ghost Firewall

> **nftables firewall web management panel** running on OpenWrt routers and Debian / Ubuntu cloud hosts
> Rule management · Port knocking / SPA · **WireGuard VPN** · Port forwarding · DDNS · **Authenticated reverse proxy gateway**

Ghost Firewall (formerly internal codename **nftables-web-v2**) is a lightweight firewall console deployed on OpenWrt routers or Debian / Ubuntu cloud servers.
It moves the day-to-day operation of nftables rules into a self-signed-certificate HTTPS panel, while consolidating "exposing internal services to the public internet" into a **single-port gateway that requires authentication first**.

**In one sentence: a zero-build, firewall control panel that does not expose itself to the public internet by default, for home / home-lab routers and Debian / Ubuntu cloud hosts.**
