---
repo: "jadylc/caddyUI"
name: "caddyUI"
description: "A clean, ad-free Chinese-language Caddy web management panel — reverse proxy / certificates / dynamic DNS / access control / domain monitoring / push notifications / Wake-on-LAN"
originalDescription: "纯净无广的中文 Caddy Web 管理面板 — 反向代理 / 证书 / 动态 DNS / 访问控制 / 域名监控 / 推送通知 / 网络唤醒"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/jadylc/caddyUI"
homepage: "https://hub.docker.com/r/lc121a/caddy-ui"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [57, 41]
topics: ["caddy", "chinese", "dns", "docker", "dynamic-dns", "https", "reverse-proxy", "ssl", "wake-on-lan", "web-panel"]
stars: 13
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-06-24T02:46:32Z"
lastCommitAt: "2026-12-05T12:26:49Z"
lastReleaseAt: "2026-10-14T07:23:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 31
maintainers: ["jadylc"]
openGraphImageUrl: "https://opengraph.githubassets.com/395c17aa1f18e39c8d48aa4406a9ef17cb2736c5456e5a978708b60f38061c4b/jadylc/caddyUI"
---

A Chinese-language Caddy web management panel for personal servers, home gateways, and lightweight reverse proxy nodes.

---

## Introduction

**Caddy UI** bundles a customized Caddy, a React frontend console, and a Go backend API into a single container, providing visual management of reverse proxying, certificates, dynamic DNS, access control, communication rules, domain monitoring, push notifications, and Wake-on-LAN.

It is well suited to scenarios such as:

| Scenario | What you can do with it |
| --- | --- |
| Home server | Manage public entry points for a NAS, media services, and intranet web services |
| Lightweight reverse proxy gateway | Centrally configure HTTPS, certificates, forwarding, access control, and audit logs |
| Dynamic public IP | Automatically maintain DNS records, and use domain monitoring to detect resolution anomalies |
| Free domain hosting | Manage DigitalPlat / DNSHE domain reminders, renewals, and notifications |
| LAN devices | Store device MAC addresses and send Wake-on-LAN magic packets with one click |
